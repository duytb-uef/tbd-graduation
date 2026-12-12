(() => {
  const clamp = x => Math.max(0,Math.min(1,x));
  const smooth = t => t*t*(3-2*t);
  const scene = document.createElement('section');
  scene.className = 'interlude';
  scene.innerHTML = `<div><picture><img loading="lazy" alt=""></picture>
    <h2>One chapter ends.<i>Another begins.</i></h2></div>`;
  const portrait = 'images/89bc32310ec896e43d7d1c75.png'; // Gallery No. 19
  scene.querySelector('img').src = photos.includes(portrait) ? portrait : printSource(covers[0]);
  $('#gallery').before(scene);
  const picture = scene.querySelector('picture');
  const caption = scene.querySelector('h2');
  let scheduled = false, progress, previousTime;
  function reveal(now) {
    scheduled = false;
    if (reducedMotion.matches) {
      picture.removeAttribute('style');
      caption.removeAttribute('style');
      progress = undefined;
      return;
    }
    const rect = scene.getBoundingClientRect();
    const height = scene.firstElementChild.offsetHeight;
    if (rect.bottom < 0 || rect.top > innerHeight) {
      progress = undefined;
      return;
    }
    const goal = clamp((height*.38-rect.top)/(rect.height-height*.66));
    const dt = now - previousTime;
    previousTime = now;
    if (progress === undefined || Math.abs(goal-progress) > .6) progress = goal;
    else progress += (goal-progress)*(1-Math.exp(-Math.min(36,dt)/63));
    if (Math.abs(goal-progress) > .0004) requestReveal();
    else progress = goal;
    const growth = smooth(clamp(progress*1.45));
    const title = smooth(clamp((progress-.51)*2.5));
    picture.style.setProperty('--crop', (1-growth)*22+'%');
    picture.style.setProperty('--sides', (1-growth)*(innerWidth<760 ? 16 : 31)+'%');
    picture.style.setProperty('--zoom', 0.92+growth*.08);
    caption.style.setProperty('--title', title);
    caption.style.setProperty('--lift', (1-title)*60+'px');
  }
  function requestReveal() {
    if (!scheduled) requestAnimationFrame(reveal);
    scheduled = true;
  }
  addEventListener('scroll',requestReveal,{passive:true});
  addEventListener('resize',requestReveal);
  reducedMotion.addEventListener('change',requestReveal);
  requestReveal();

  const finale = $('.grand-finale');
  const copy = finale.querySelector('.finale-copy');
  const canvas = document.createElement('canvas');
  const again = document.createElement('button');
  again.className = 'again';
  again.textContent = '\u21bb  Replay finale';
  canvas.className = 'constellation';
  canvas.setAttribute('aria-hidden','true');
  finale.append(canvas,again);
  const ctx = canvas.getContext('2d');
  const gold = ['#f6c570','#ffecbc','#fff8da','#e6a849'];
  // Sample the monogram once, then draw each point along its own curved path.
  const mask = document.createElement('canvas');
  mask.width = 560;
  mask.height = 190;
  const ink = mask.getContext('2d');
  ink.font = '202px Georgia, serif';
  ink.textBaseline = 'middle';
  ink.textAlign = 'center';
  ink.fillText('TBD.',280,105,540);
  const pixels = ink.getImageData(0,0,560,190).data;
  const dots = [];
  for (let y=0;y<190;y+=3) {
    for (let x=0;x<560;x+=3) {
      if (pixels[(y*560+x)*4+3] < 90) continue;
      const angle = Math.random()*Math.PI*2;
      const distance = .25+Math.random()*.55;
      dots.push({x:x-280,y:y-95,dx:Math.cos(angle)*distance,dy:Math.sin(angle)*distance,
        curve:Math.random()-.5,delay:Math.random()*.65,size:1.3+Math.random()*1.9,
        color:gold[dots.length%gold.length]});
    }
  }
  let frame, start, width, height, footerHeight, seen=false;
  function finish() {
    cancelAnimationFrame(frame);
    frame = 0;
    copy.inert = false;
    finale.classList.remove('composing');
    finale.classList.add('ready');
    again.hidden = reducedMotion.matches;
  }
  function draw(t) {
    ctx.clearRect(0,0,width,height);
    const rise = smooth(clamp((t-2.15)/.95));
    const scale = Math.min(width*.73/560,height*.26/190)*(1-.64*rise);
    const cy = height*.47*(1-rise) + Math.max(height*.18, Math.min(height*.28,footerHeight + height*.065))*rise;
    for (const p of dots) {
      const u = clamp((t-p.delay)/1.27);
      const drift = (1-u)**2;
      const bend = Math.sin(smooth(u)*Math.PI)*p.curve;
      const x = width/2+p.x*scale+width*(p.dx*drift-p.dy*bend);
      const y = cy+p.y*scale+height*(p.dy*drift+p.dx*bend);
      const radius = Math.max(.53,p.size*scale*.61);
      ctx.globalAlpha = .68+.31*Math.sin(t*5+p.dx*50);
      ctx.fillStyle = p.color;
      ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
    }
    ctx.globalAlpha=1;
  }
  function tick(now) {
    const elapsed = (now-start)/1000;
    draw(elapsed);
    if (elapsed >= 3.1) finish();
    else frame = requestAnimationFrame(tick);
  }
  function play() {
    seen = true;
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) {
      finish();
      draw(4);
      return;
    }
    finale.classList.remove('ready');
    finale.classList.add('composing');
    copy.inert = true;
    again.hidden = true;
    start = performance.now();
    frame = requestAnimationFrame(tick);
  }
  function size() {
    width = finale.clientWidth;
    height = finale.clientHeight;
    footerHeight = document.querySelector('footer').offsetHeight;
    const ratio = Math.min(devicePixelRatio,2);
    canvas.width = width*ratio;
    canvas.height = height*ratio;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    if (seen && !frame) draw(4);
  }
  size();
  new ResizeObserver(size).observe(finale);
  again.onclick = play;
  again.hidden = true;
  reducedMotion.addEventListener('change',() => { if (seen) play(); });
  if (!reducedMotion.matches) finale.classList.add('composing');
  else { seen = true; finish(); draw(4); }
  new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting && entry.intersectionRatio >= .48) {
      observer.disconnect();
      if (!seen) play();
    }
  },{threshold:[0,.48]}).observe(finale);
  copy.addEventListener('focusin', () => {
    if (!seen) { seen=true; finish(); draw(4); }
  });
})();
