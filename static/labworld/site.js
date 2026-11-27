'use strict';
const $ = id => document.getElementById(id);

// Short recordings load only as they enter the viewport. No WebGL model is loaded here.
const previews = [...document.querySelectorAll('.preview-video')];
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let previewsEnabled = !motionPreference.matches && !navigator.connection?.saveData;
const visiblePreviews = new Set();
const manuallyPaused = new WeakSet();
const previewToggle = $('preview-toggle');
function syncPreviews() {
  if (!previewToggle) return;
  previewToggle.textContent = previewsEnabled ? 'Pause previews' : 'Play previews';
  previewToggle.setAttribute('aria-pressed', String(previewsEnabled));
  for (const video of previews) {
    if (previewsEnabled && visiblePreviews.has(video) && !document.hidden && !manuallyPaused.has(video)) {
      video.muted = true;
      video.play().catch(() => { /* Native controls remain usable if autoplay is blocked. */ });
    } else video.pause();
  }
}
if (previewToggle) {
  previewToggle.hidden = false;
  previewToggle.addEventListener('click', () => {
    previewsEnabled = !previewsEnabled;
    if (previewsEnabled) previews.forEach(video => manuallyPaused.delete(video));
    syncPreviews();
  });
  for (const video of previews) {
    video.addEventListener('pause', () => {
      if (previewsEnabled && visiblePreviews.has(video) && !document.hidden && video.currentTime > 0) manuallyPaused.add(video);
    });
    video.addEventListener('play', () => manuallyPaused.delete(video));
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visiblePreviews.add(entry.target);
        else visiblePreviews.delete(entry.target);
      }
      syncPreviews();
    }, {threshold: .15});
    previews.forEach(video => observer.observe(video));
  } else previews.forEach(video => visiblePreviews.add(video));
  document.addEventListener('visibilitychange', syncPreviews);
  motionPreference.addEventListener('change', event => { previewsEnabled = !event.matches && !navigator.connection?.saveData; syncPreviews(); });
  syncPreviews();
}

for (const [name, url] of Object.entries(window.LABWORLD_LINKS || {})) {
  if (!['arxiv', 'code'].includes(name) || !url) continue;
  try {
    if (new URL(url).protocol !== 'https:') continue;
    const link = document.createElement('a');
    Object.assign(link, {href: url, className: 'pill', textContent: name === 'arxiv' ? 'arXiv' : 'Code (private)', target: '_blank', rel: 'noopener'});
    $(name + '-link')?.replaceWith(link);
  } catch { /* Keep the honest pending label for an invalid configuration. */ }
}

const labStage = $('lab-stage');
const labCover = $('lab-cover');
const loadLab = $('load-lab');
const unloadLab = $('unload-lab');
const labStatus = $('lab-status');
loadLab?.addEventListener('click', () => {
  if ($('lab-frame') || !labStage || !labCover) return;
  const frame = document.createElement('iframe');
  frame.id = 'lab-frame'; frame.title = 'LabWorld interactive pipetting bench';
  frame.src = 'bench/'; frame.allow = 'fullscreen'; frame.allowFullscreen = true;
  labCover.hidden = true;
  labStage.append(frame);
  if (unloadLab) unloadLab.hidden = false;
  if (labStatus) labStatus.textContent = 'Bench viewer opened. Scene download progress is shown inside the viewer.';
  frame.focus();
});
unloadLab?.addEventListener('click', () => {
  $('lab-frame')?.remove();
  if (labCover) labCover.hidden = false;
  unloadLab.hidden = true;
  if (labStatus) labStatus.textContent = 'Viewer closed. The bench model will load when you launch it again.';
  loadLab?.focus();
});
const bibtex = $('bibtex');
const copyStatus = $('copy-status');
$('copy-citation')?.addEventListener('click', async () => {
  if (!bibtex || !copyStatus) return;
  try {
    await navigator.clipboard.writeText(bibtex.textContent);
    copyStatus.textContent = 'BibTeX copied.';
  } catch {
    const range = document.createRange(); range.selectNodeContents(bibtex);
    const selection = window.getSelection(); selection?.removeAllRanges(); selection?.addRange(range);
    copyStatus.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
  }
});

// Only paper-dataset sequences are selectable. Switching does not autoplay audio.
const datasetDemos = {
  'pipetting-105': {name: 'Pipetting · episode 105', detail: "Inspect the pipette's movement relative to the labware."},
  'pipetting-108': {name: 'Pipetting · episode 108', detail: 'Inspect another pipetting sequence and the articulated tip box.'},
  'vortexing-26': {name: 'Vortexing · episode 26', detail: 'Follow the manipulated tube between the rack and vortex mixer.'}
};
function selectDatasetDemo(key) {
  const demo = datasetDemos[key], video = $('reconstruction-video');
  if (!demo || !video) return;
  video.pause();
  video.poster = `assets/${key}-poster.webp`;
  video.querySelector('source').src = `assets/${key}-comparison.mp4`;
  video.setAttribute('aria-label', `${demo.name}: source observation left, reconstructed replay right`);
  $('demo-download').href = `assets/${key}-comparison.mp4`;
  const title = document.createElement('strong'); title.textContent = `${demo.name}. `;
  $('demo-caption').replaceChildren(title, `Source observation on the left, reconstructed replay on the right. ${demo.detail}`);
  document.querySelectorAll('[data-demo]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.demo === key)));
  video.load();
}
document.querySelectorAll('[data-demo]').forEach(button => button.addEventListener('click', () => selectDatasetDemo(button.dataset.demo)));
document.querySelectorAll('[data-demo-link]').forEach(link => link.addEventListener('click', () => selectDatasetDemo(link.dataset.demoLink)));
