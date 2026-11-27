import * as THREE from 'three';

// Conservative per-mesh bounds, not a rigid-body simulation. Internal parts of
// one asset may touch; separate assets and the bench structure may not overlap.
const EPS = 0.0001; // 0.1 mm glTF/contact tolerance
const GAP = 0.0005;
const axes = ['x', 'y', 'z'];
const penetrates = (a, b) => axes.every(k => Math.min(a.max[k], b.max[k]) - Math.max(a.min[k], b.min[k]) > EPS);
function sweepEntry(a, b, delta) {
  let enter = -Infinity, leave = Infinity;
  for (const k of axes) {
    if (Math.abs(delta[k]) < 1e-12) {
      if (Math.min(a.max[k], b.max[k]) - Math.max(a.min[k], b.min[k]) <= EPS) return null;
    } else {
      const t1 = (b.min[k] + EPS - a.max[k]) / delta[k];
      const t2 = (b.max[k] - EPS - a.min[k]) / delta[k];
      enter = Math.max(enter, Math.min(t1, t2));
      leave = Math.min(leave, Math.max(t1, t2));
    }
  }
  return enter < leave && leave > 0 && enter < 1 ? Math.max(0, enter) : null;
}
function record(id, meshes, asset = null) {
  for (const mesh of meshes) if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  return {id, asset, meshes, boxes: meshes.map(() => new THREE.Box3()), bounds: new THREE.Box3()};
}

export class PlacementGuard {
  constructor(assets, root, supportBounds) {
    this.assets = assets;
    this.support = supportBounds;
    this.records = new Map();
    for (const a of assets.values()) {
      const meshes = [];
      a.object.traverse(o => { if (o.isMesh) meshes.push(o); });
      this.records.set(a.id, record(a.id, meshes, a));
    }
    const structure = [];
    root.traverse(o => {
      if (!o.isMesh || !/^(LabTable|Room_\||Shelf_upright|Shelf_board)/.test(o.name)) return;
      let ancestor = o;
      while (ancestor && !ancestor.userData.benchAsset) ancestor = ancestor.parent;
      if (!ancestor) structure.push(o);
    });
    this.structure = record('bench-structure', structure);
    this.refreshAll();
  }
  refresh(r) {
    if (typeof r === 'string') r = this.records.get(r);
    if (r.asset) r.asset.object.updateWorldMatrix(true, true);
    r.bounds.makeEmpty();
    r.meshes.forEach((mesh, i) => {
      mesh.updateWorldMatrix(true, false);
      r.boxes[i].copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
      r.bounds.union(r.boxes[i]);
    });
    return r;
  }
  refreshAll() { for (const r of this.records.values()) this.refresh(r); this.refresh(this.structure); }
  obstacles(id) { return [...this.records.values()].filter(r => r.id !== id).concat(this.structure); }
  outside(bounds) {
    return this.support && ['x', 'z'].some(k => bounds.min[k] < this.support[k][0] - EPS || bounds.max[k] > this.support[k][1] + EPS);
  }
  conflict(id, previous = null) {
    const r = this.records.get(id);
    if (this.outside(r.bounds)) return 'bench-edge';
    const boxes = previous ? r.boxes.map((box, i) => box.clone().union(previous[i])) : r.boxes;
    const bounds = boxes.reduce((all, box) => all.union(box), new THREE.Box3());
    for (const other of this.obstacles(id)) {
      if (!penetrates(bounds, other.bounds)) continue;
      for (const box of boxes) for (const obstacle of other.boxes) if (penetrates(box, obstacle)) return other.id;
    }
    return null;
  }
  // Continuous translation sweep prevents a large pointer jump from passing
  // through a thin divider even if the destination itself is unoccupied.
  move(id, target) {
    const r = this.records.get(id), a = r.asset;
    if (!a.movable) return {blocked: true, obstacle: 'fixed', fraction: 0};
    const start = a.object.getWorldPosition(new THREE.Vector3());
    const delta = target.clone().sub(start); delta.y = 0;
    const length = delta.length();
    if (length < 1e-10) return {blocked: false, fraction: 1};
    let fraction = 1, obstacle = null;
    if (this.support) for (const k of ['x', 'z']) {
      if (Math.abs(delta[k]) < 1e-12) continue;
      const limit = delta[k] > 0 ? (this.support[k][1] - r.bounds.max[k]) / delta[k] : (this.support[k][0] - r.bounds.min[k]) / delta[k];
      if (limit < fraction) { fraction = Math.max(0, limit); obstacle = 'bench-edge'; }
    }
    const swept = r.bounds.clone().union(r.bounds.clone().translate(delta));
    for (const other of this.obstacles(id)) {
      if (!penetrates(swept, other.bounds)) continue;
      for (const box of r.boxes) for (const b of other.boxes) {
        const entry = sweepEntry(box, b, delta);
        if (entry !== null && entry < fraction) { fraction = entry; obstacle = other.id; }
      }
    }
    if (obstacle) fraction = Math.max(0, fraction - GAP / length);
    a.object.position.copy(a.object.parent.worldToLocal(start.addScaledVector(delta, fraction)));
    this.refresh(r);
    return {blocked: !!obstacle, obstacle, fraction};
  }
  // Rotation and hinges use small swept mesh boxes, so the path is checked as
  // well as its endpoint. A blocked action stops at the last valid pose.
  transition(id, apply, travel) {
    const r = this.records.get(id), steps = Math.max(1, Math.ceil(travel / 0.0005));
    let safe = 0;
    for (let i = 1; i <= steps; i++) {
      const previous = r.boxes.map(b => b.clone());
      const next = i / steps;
      apply(next); this.refresh(r);
      const obstacle = this.conflict(id, previous);
      if (obstacle) {
        let low = safe, high = next;
        for (let j = 0; j < 12; j++) {
          const mid = (low + high) / 2;
          apply(mid); this.refresh(r);
          if (this.conflict(id, previous)) high = mid; else low = mid;
        }
        apply(low); this.refresh(r);
        return {blocked: true, obstacle, fraction: low};
      }
      safe = next;
    }
    return {blocked: false, fraction: 1};
  }
  audit() {
    this.refreshAll();
    const issues = [];
    for (const r of this.records.values()) {
      const conflict = this.conflict(r.id);
      if (conflict) issues.push({asset: r.id, obstacle: conflict});
    }
    return issues;
  }
}
