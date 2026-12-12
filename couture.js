const viewer = $('#viewer'), stage = $('.stage'), full = $('#full');
let current = 0, timer;
let selection = photos;
function show(index, list = photos) {
  full.dataset.direction = index < current ? -1 : 1;
  selection = list;
  current = (index + selection.length) % selection.length;
  stage.classList.remove('zoomed');
  full.src = printSource(selection[current]);
  $('#download').href = selection[current];
  full.alt = 'Graduation photograph ' + (current + 1);
  $('#count').textContent = (current + 1) + ' / ' + selection.length;
  if (!viewer.open) viewer.showModal();
  // Warm only the adjacent prints, including wrap-around at either end.
  for (const delta of [-1,1]) {
    const src = list[(current+delta+list.length)%list.length];
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = printSource(src);
  }
}
function slideshow(active) {
  clearInterval(timer);
  timer = active ? setInterval(() => {
    if (!document.hidden) show(current + 1, selection);
  }, 4500) : null;
  $('#play').textContent = active ? 'Pause' : 'Play';
}
function step(delta) {
  slideshow(false);
  show(current + delta, selection);
}
$('#exhibit').onclick = () => { show(0); slideshow(true); };
$('#play').onclick = () => slideshow(!timer);
$('#prev').onclick = () => step(-1);
$('#next').onclick = () => step(1);
$('#close').onclick = () => viewer.close();
viewer.onclose = () => slideshow(false);
viewer.onkeydown = e => {
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
};
full.onclick = e => {
  slideshow(false);
  const r = full.getBoundingClientRect();
  if (stage.classList.toggle('zoomed')) {
    stage.scrollLeft = (e.clientX-r.left)*1.8 - stage.clientWidth/2;
    stage.scrollTop = (e.clientY-r.top)*1.8 - stage.clientHeight/2;
  }
};
let start;
stage.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
stage.ontouchend = e => {
  if (!start || stage.classList.contains('zoomed')) return;
  const end = e.changedTouches[0], dx = end.clientX-start.clientX;
  if (Math.abs(dx) > Math.max(32, Math.abs(end.clientY-start.clientY))) step(dx > 0 ? -1 : 1);
};
