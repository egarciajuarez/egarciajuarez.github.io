/* All content and navigation work without JavaScript. */
(() => {
  const box = document.querySelector('#query');
  if (!box) return;
  const tools = document.querySelector('.tools');
  const feedback = document.querySelector('.feedback');
  const matches = document.querySelector('#matches');
  const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const entries = [...document.querySelectorAll('.papers [data-year]')].map((el, index) => ({
    el, number: index + 1,
    words: normalize(el.querySelector('.citation').textContent + ' ' + [...el.querySelectorAll('a')].map(a=>a.href).join(' '))
  }));
  function filter() {
    const numberQuery = box.value.trim().match(/^\[(\d+)\]$/);
    const terms = normalize(box.value).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const {el,number,words} of entries) {
      el.hidden = numberQuery ? number !== Number(numberQuery[1]) :
        !terms.every(term => /^(19|20)\d\d$/.test(term) ? el.dataset.year === term : words.includes(term));
      if (!el.hidden) count++;
    }
    feedback.hidden = !terms.length;
    matches.textContent = count ? count + (count === 1 ? ' paper' : ' papers') : 'No matching papers.';
  }
  function reset() {
    box.value = '';
    filter();
    box.focus({preventScroll:true});
  }
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches('[data-year]') && target.hidden) {
      box.value = '';
      filter();
      target.scrollIntoView();
    }
  }
  tools.hidden = false;
  document.querySelector('.reset').addEventListener('click',reset);
  box.addEventListener('input',filter);
  box.addEventListener('keydown',e => { if (e.key === 'Escape') reset(); });
  window.addEventListener('pageshow',() => {filter();reveal();});
  window.addEventListener('hashchange',reveal);
  filter();
})();
