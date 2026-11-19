(() => {
  const filters = document.querySelector('.filters');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const papers = [...document.querySelectorAll('.paper')];
  const status = document.querySelector('.filter-status');
  if (!filters || !papers.length) return;
  const labels = {selected:'selected papers',all:'papers',agents:'papers on agents and related applications',llm:'papers on LLM learning, reasoning, and inference',science:'papers on world models and science'};
  function select(filter) {
    let count = 0;
    papers.forEach(paper => {
      const visible = filter === 'all' || (filter === 'selected' ? paper.dataset.selected === 'true' : paper.dataset.group === filter);
      paper.hidden = !visible;
      if (visible) count++;
    });
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    status.textContent = `${count} ${labels[filter]}`;
  }
  function revealHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.classList.contains('paper')) {
      if (target.hidden) select(target.dataset.group);
      requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
    }
  }
  filters.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  select('selected');
  window.addEventListener('hashchange', revealHash);
  revealHash();
})();
