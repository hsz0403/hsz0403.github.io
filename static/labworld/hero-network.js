/* Original LabWorld title effect. No third-party visual code or dependencies.
   Animation runs only while a fine pointer is in the visible title region;
   idle, touch, reduced-motion and background tabs use a static drawing. */
(() => {
  const canvas = document.getElementById('hero-network');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const host = canvas.parentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let width = 0, height = 0, points = [], edges = [], frame = 0, visible = false;
  let pointer = null, settling = 0, last = 0;
  const active = () => !reduced.matches && fine.matches && visible && !document.hidden;
  const random = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  function geometry() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width; height = rect.height;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    points = []; edges = [];
    const columns = Math.max(4, Math.round(width / 115)), rows = Math.max(4, Math.round(height / 100));
    for (let y = 0; y <= rows; y++) for (let x = 0; x <= columns; x++) {
      const n = y * (columns + 1) + x;
      const px = (x + (random(n + 1) - .5) * .85) * width / columns;
      const py = (y + (random(n + 150) - .5) * .8) * height / rows;
      points.push({x:px, y:py, dx:0, dy:0});
      if (x) edges.push([n - 1, n]);
      if (y) edges.push([n - columns - 1, n]);
      if (x && y && random(n + 200) > .3) edges.push([n - columns - 2, n]);
    }
    canvas.dataset.motion = active() ? 'interactive' : 'static';
    draw();
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    const pos = p => ({x:p.x + p.dx, y:p.y + p.dy});
    for (const [a, b] of edges) {
      const p = pos(points[a]), q = pos(points[b]);
      const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
      const near = pointer ? Math.max(0, 1 - Math.hypot(mx - pointer.x, my - pointer.y) / 190) : 0;
      // Less contrast behind the center text, stronger at the outer edges.
      const side = Math.min(1, Math.abs(mx / width - .5) * 2.6);
      const alpha = .035 + side * .10 + near * .28;
      ctx.strokeStyle = `rgba(54,112,131,${alpha})`;
      ctx.lineWidth = .65 + near * .55;
      ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    }
    for (const point of points) {
      const p = pos(point);
      const near = pointer ? Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / 190) : 0;
      ctx.fillStyle = `rgba(43,113,136,${.16 + near * .55})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.2 + near * 1.9, 0, Math.PI * 2); ctx.fill();
      if (pointer && near > .55) {
        ctx.strokeStyle = `rgba(43,113,136,${near * .14})`;
        ctx.lineWidth = .65; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
      }
    }
  }
  function tick(now) {
    frame = 0;
    if (!active()) return stop();
    // A small, event-driven 30 fps field leaves resources for the lab viewer.
    if (now - last >= 32) {
      last = now;
      for (const p of points) {
        const x = pointer ? pointer.x - p.x : 0, y = pointer ? pointer.y - p.y : 0;
        const strength = pointer ? Math.max(0, 1 - Math.hypot(x, y) / 190) * .13 : 0;
        p.dx += (x * strength - p.dx) * .18; p.dy += (y * strength - p.dy) * .18;
      }
      draw();
      if (!pointer && --settling <= 0) return stop();
    }
    frame = requestAnimationFrame(tick);
  }
  function start() { if (!frame && active()) frame = requestAnimationFrame(tick); }
  function stop() {
    cancelAnimationFrame(frame); frame = 0; pointer = null;
    for (const p of points) { p.dx = 0; p.dy = 0; }
    canvas.dataset.motion = active() ? 'interactive' : 'static';
    draw();
  }
  host.addEventListener('pointermove', event => {
    if (!active() || event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    pointer = {x:event.clientX - rect.left, y:event.clientY - rect.top};
    canvas.dataset.motion = 'interactive'; start();
  }, {passive:true});
  host.addEventListener('pointerleave', () => { pointer = null; settling = 22; if (frame) start(); });
  new ResizeObserver(geometry).observe(host);
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (!visible) stop(); }, {threshold:0}).observe(host);
  document.addEventListener('visibilitychange', stop);
  reduced.addEventListener('change', stop); fine.addEventListener('change', stop);
  addEventListener('pagehide', stop);
  geometry();
})();
