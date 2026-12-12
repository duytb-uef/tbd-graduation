(() => {
  const hero = $('.hero');
  const intro = document.createElement('div');
  intro.className = 'overture';
  intro.innerHTML = `
    <small>The graduation collection</small>
    <div class="prints" aria-hidden="true"></div>
    <div class="dedication">Trần Bảo Duy <small>Class of 2026</small></div>
    <button type="button">Skip intro →</button>`;
  const prints = intro.querySelector('.prints');
  const selection = [...new Set([photos[1],photos[10],photos[12],...photos].filter(Boolean))].slice(0,3);
  selection.forEach((src,i) => {
    const card = new Image();
    card.alt = '';
    card.src = printSource(src);
    card.style.setProperty('--side',i-1);
    prints.append(card);
  });
  let timer, hide;
  function finish() {
    clearTimeout(timer);
    clearTimeout(hide);
    intro.remove();
    hero.classList.remove('opening-titles');
    hero.classList.add('settled');
  }
  function play() {
    clearTimeout(timer);
    clearTimeout(hide);
    hero.classList.remove('settled','opening-titles');
    document.body.append(intro);
    void hero.offsetWidth;
    hero.classList.add('opening-titles');
    hide = setTimeout(() => intro.remove(), 3260);
    timer = setTimeout(finish,4700);
  }
  intro.querySelector('button').onclick = finish;
  $('#replay').onclick = () => {
    window.scrollTo({top:0,behavior:'instant'});
    play();
  };
  document.addEventListener('keydown',e => {
    if (intro.isConnected && ['Escape','Tab'].includes(e.key)) finish();
  });
  window.addEventListener('scroll',() => {
    if (intro.isConnected && scrollY > 40) finish();
  },{passive:true});
  if (!reducedMotion.matches && (!location.hash || location.hash === '#home') && scrollY < 40) play();
  else hero.classList.add('settled');
})();
