const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const body = document.body;
const cover = one('#home');
const scenes = [
  ['夏の踏切', 'Summer Crossing', '#0449a8'],
  ['上海の夕暮れ', 'Shanghai at Dusk', '#39336a'],
  ['流れ星', 'Shooting Star', '#001638']
];
// Fetch only the selected scene. Keep the current art visible until the next
// image is decoded, even when the visitor clicks several times on a slow link.
const sceneImages = all('.frame img');
const requests = new Map();
let index = 0, requested = 0, revision = 0;
function prepareScene(i) {
  const img = sceneImages[i];
  if (!requests.has(i)) {
    if (img.dataset.src) img.src = img.dataset.src;
    const pending = img.decode().catch(error => {
      requests.delete(i);
      throw error;
    });
    requests.set(i, pending);
  }
  return requests.get(i);
}
async function changeScene(step) {
  const id = ++revision;
  requested = (requested + step + scenes.length) % scenes.length;
  one('#scene-status').textContent = '';
  cover.setAttribute('aria-busy', 'true');
  try {
    if (requested !== index) await prepareScene(requested);
  } catch {
    if (id === revision) {
      requested = index;
      one('#scene-status').textContent = 'Scene unavailable. Please try again.';
    }
    return;
  } finally {
    if (id === revision) cover.removeAttribute('aria-busy');
  }
  if (id !== revision || requested === index) return;
  index = requested;
  cover.dataset.index = index;
  all('.frame').forEach((frame, i) => frame.classList.toggle('active', index === i));
  one('.count span').textContent = String(index + 1).padStart(2,'0');
  one('.track i').style.transform = 'translateX(' + 100 * index + '%)';
  one('.jp').textContent = scenes[index][0];
  one('.en').textContent = scenes[index][1];
  one('meta[name=theme-color]').content = scenes[index][2];
  ambience.scene(index);
  cover.dispatchEvent(new Event('scenechange'));
}
one('.next').onclick = () => changeScene(1);
one('.prev').onclick = () => changeScene(-1);
for (const [selector, step] of [['.next', 1], ['.prev', -1]]) {
  one(selector).addEventListener('pointerenter', e => {
    if (e.pointerType !== 'mouse' || navigator.connection?.saveData) return;
    prepareScene((index + step + scenes.length) % scenes.length).catch(() => {});
  });
}

if ('IntersectionObserver' in window) {
  const approaching = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (target.dataset.portrait) target.src = target.dataset.portrait;
      else target.classList.add('nearby');
      approaching.unobserve(target);
    }
  }, { rootMargin: '130px 0px' });
  all('[data-portrait], #research, footer').forEach(el => approaching.observe(el));
}
let start;
cover.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
cover.addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(48, 2 * Math.abs(dy))) changeScene(dx < 0 ? 1 : -1);
  start = null;
}, {passive:true});

const view = one('.view');
function artwork(show) {
  if (show) window.scrollTo({top:0,behavior:'instant'});
  body.classList.toggle('art', show);
  cover.dispatchEvent(new Event('coverresize'));
  for (const el of all('header,.intro,.switcher,.scroll,.paper,footer,.skip')) el.inert = show;
  view.setAttribute('aria-pressed', show);
  view.setAttribute('aria-label',show ? 'Show homepage' : 'Hide text and view artwork');
  view.title = show ? 'Show homepage (Esc)' : 'View artwork';
  view.querySelector('use').setAttribute('href',show ? '#close' : '#focus');
}
view.onclick = () => artwork(!body.classList.contains('art'));
const menu = one('.menu');
function toggleMenu(show) {
  menu.setAttribute('aria-expanded', show);
  body.classList.toggle('open',show);
}
menu.onclick = () => toggleMenu(!body.classList.contains('open'));
document.addEventListener('click', e => {
  if (!e.target.closest('.menu') && body.classList.contains('open')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (body.classList.contains('art')) artwork(false);
    if (body.classList.contains('open')) {toggleMenu(false);menu.focus();}
  }
  if (e.altKey || e.metaKey || e.ctrlKey || scrollY > cover.offsetHeight / 2) return;
  if (e.key === 'ArrowRight') changeScene(1);
  if (e.key === 'ArrowLeft') changeScene(-1);
});
const nav = all('nav a');
const anchors = nav.map(a => document.getElementById(a.hash.slice(1)));
function highlight() {
  body.classList.toggle('reading', scrollY > cover.offsetHeight - 95);
  const current = anchors.filter(section => section.getBoundingClientRect().top <= innerHeight * .33).pop();
  for (let i=0;i<nav.length;i++) {
    if (anchors[i] === current) nav[i].setAttribute('aria-current','location');
    else nav[i].removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',()=>{highlight();toggleMenu(false);});
highlight();

const filters = all('[data-filter]');
const papers = all('.papers article');
const more = one('.more');
// Global totals stay stable when the visitor filters or expands the list.
function publicationTotals() {
  const rows = papers.map(paper => paper.dataset);
  const lead = rows.filter(p => p.role === 'first' || p.role === 'cofirst');
  const counts = {
    total: rows.length,
    preprints: rows.filter(p => p.tier === 'preprint').length,
    lead: lead.length,
    first: lead.filter(p => p.role === 'first').length,
    cofirst: lead.filter(p => p.role === 'cofirst').length,
  };
  for (const tier of ['A', 'B']) {
    counts[tier] = rows.filter(p => p.tier === tier).length;
    counts['lead' + tier] = lead.filter(p => p.tier === tier).length;
  }
  for (const el of all('.pub-totals [data-count]')) el.textContent = counts[el.dataset.count];
}
publicationTotals();
let area = 'all', expanded = false;
function showPapers() {
  const limited = area === 'all' && !expanded;
  filters.forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === area));
  papers.forEach((paper, i) => {
    if (area === 'all') paper.hidden = limited && i >= 5;
    else if (area === 'preprints') paper.hidden = paper.dataset.tier !== 'preprint';
    else paper.hidden = area !== paper.dataset.area;
  });
  more.hidden = area !== 'all' || papers.length <= 5;
  more.setAttribute('aria-expanded', expanded);
  more.textContent = expanded ? 'Show fewer papers' : 'Show all ' + papers.length + ' papers';
  one('#results').textContent = all('article:not([hidden])').length + ' papers shown';
  highlight();
}
filters.forEach(button => button.onclick = () => {
  area = button.dataset.filter;
  expanded = area === 'all';
  showPapers();
});
more.onclick = () => {
  expanded = !expanded;
  showPapers();
  if (!expanded) one('.filters').scrollIntoView();
  else {
    papers[5].querySelector('a').focus({preventScroll:true});
    papers[5].scrollIntoView({block:'center'});
  }
};
showPapers();

const soundButton = one('.sound');
soundButton.onclick = async () => {
  soundButton.disabled = true;
  try {
    const on = soundButton.getAttribute('aria-pressed') !== 'true';
    if (on) await ambience.start();
    else ambience.stop();
    soundButton.setAttribute('aria-pressed', on);
    soundButton.querySelector('b').textContent = on ? 'on' : 'off';
    soundButton.title = on ? 'Mute ambient sound' : 'Play ambient sound';
  } catch {
    soundButton.title = 'Sound unavailable in this browser';
    soundButton.querySelector('b').textContent = 'unavailable';
  } finally {soundButton.disabled = false;}
};
