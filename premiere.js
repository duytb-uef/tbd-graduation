(() => {
  const reel = document.createElement('section');
  reel.id = 'motion';
  reel.className = 'motion-stage';
  reel.setAttribute('aria-label', 'Featured photographs');
  reel.innerHTML = `
    <header><small>Swipe or drag to explore</small><h2>Time in <i>motion.</i></h2></header>
    <div class="motion-track"></div>
    <div class="film-controls">
      <button aria-label="Previous featured photo">←</button>
      <output></output>
      <button aria-label="Next featured photo">→</button>
    </div>`;
  $('.hero').after(reel);
  const track = reel.querySelector('.motion-track');
  const [back, next] = reel.querySelectorAll('.film-controls button');
  const count = reel.querySelector('output');
  const chosen = window.album.featured?.filter(src => photos.includes(src));
  const featured = chosen?.length ? chosen : covers;
  const frames = featured.map((src,i) => {
    const frame = document.createElement('button');
    frame.className = 'motion-frame';
    frame.setAttribute('aria-label','Open featured photo ' + (i+1));
    const image = new Image();
    image.src = printSource(src);
    image.alt = '';
    image.draggable = false;
    const glow = image.cloneNode();
    glow.className = 'ambient-print';
    const print = document.createElement('span');
    print.className = 'film-print';
    print.append(glow,image);
    frame.append(print);
    frame.onclick = () => show(i,featured);
    track.append(frame);
    return frame;
  });
  let active = 0, drag, suppress = false;
  let stride = 1, target = null, animation = 0;
  let position = 0, velocity = 0, lastTime = 0;
  const clamp = n => Math.max(0,Math.min(frames.length-1,n));
  function update(index) {
    active = clamp(index);
    count.textContent = pad(active+1) + ' / ' + pad(frames.length);
    frames.forEach((frame,i) => frame.classList.toggle('current',i === active));
    back.disabled = active === 0;
    next.disabled = active === frames.length-1;
  }
  // Keep the requested destination independent of the frame currently in view.
  function stop() {
    cancelAnimationFrame(animation);
    animation = 0;
    target = null;
    velocity = 0;
    track.classList.remove('moving');
  }
  function advance(now) {
    const dt = Math.min(.05,Math.max(0,(now-lastTime)/1000));
    lastTime = now;
    // Closed-form critically damped spring, retaining speed when retargeted.
    const error = position - target;
    const rate = 18;
    const slope = velocity + rate * error;
    const decay = Math.exp(-rate*dt);
    position = target + (error + slope*dt)*decay;
    velocity = (velocity - rate*slope*dt)*decay;
    const done = Math.abs(position-target)*stride < .45 && Math.abs(velocity) < .04;
    if (done) position = target;
    track.scrollLeft = position * stride;
    render(position);
    if (done) stop();
    else animation = requestAnimationFrame(advance);
  }
  function go(index,instant=false) {
    if (target === null) position = track.scrollLeft / stride;
    target = clamp(index);
    track.classList.add('moving');
    if (instant || reducedMotion.matches || Math.abs(position-target)*stride < .5) {
      position = target;
      track.scrollLeft = position * stride;
      render(position);
      stop();
    } else if (!animation) {
      lastTime = performance.now();
      animation = requestAnimationFrame(advance);
    }
  }
  back.onclick = () => go((target ?? active)-1);
  next.onclick = () => go((target ?? active)+1);
  // Keep the scroll snap targets flat and rotate only the inner prints.
  function render(position) {
    const nearest = clamp(Math.round(position));
    if (nearest !== active) update(nearest);
    frames.forEach((frame,i) => {
      const d = i - position;
      const side = Math.max(-1,Math.min(1,d));
      const depth = Math.abs(side);
      const print = frame.firstElementChild;
      print.style.transform = 'perspective(950px) translateX(' + (-side*20) +
        '%) rotateY(' + (-side*43) + 'deg) scale(' + (1-depth*.20) + ')';
      print.style.opacity = Math.max(.15,1-Math.abs(d)*.39);
      frame.style.zIndex = i === nearest ? 2 : 1;
    });
  }
  track.onscroll = () => {
    if (target === null) render(track.scrollLeft / stride);
  };
  track.addEventListener('wheel',e => {
    if (e.deltaX || e.shiftKey) stop();
  },{passive:true});
  reel.onkeydown = e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const destination = clamp((target ?? active) + (e.key === 'ArrowRight' ? 1 : -1));
    go(destination);
    frames[destination].focus({preventScroll:true});
  };
  // Touch and trackpads use native horizontal scroll and snapping.
  track.onpointerdown = e => {
    suppress = false;
    stop();
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = {x:e.clientX, left:track.scrollLeft, index:active};
  };
  track.onpointermove = e => {
    if (!drag || !(e.buttons & 1)) return;
    const dx = drag.x-e.clientX;
    if (!suppress && Math.abs(dx) < 6) return;
    suppress = true;
    track.setPointerCapture(e.pointerId);
    track.classList.add('dragging');
    track.scrollLeft = drag.left + dx;
  };
  function endDrag(e) {
    if (!drag) return;
    const origin = drag;
    drag = null;
    if (!suppress) return;
    const dx = origin.x-e.clientX;
    const distance = Math.abs(dx) > 28 ? Math.max(1, Math.round(Math.abs(dx)/stride)) : 0;
    go(origin.index + Math.sign(dx)*distance);
    track.classList.remove('dragging');
  }
  track.onpointerup = track.onpointercancel = endDrag;
  track.onpointerleave = () => { if (!suppress) drag = null; };
  track.addEventListener('click',e => {
    if (suppress && e.detail) e.stopPropagation();
    suppress = false;
  },true);
  viewer.addEventListener('close',() => { if (selection === featured) go(current,true); });
  function measure() {
    stride = frames.length > 1 ? frames[1].offsetLeft - frames[0].offsetLeft : 1;
    go(target ?? active,true);
  }
  new ResizeObserver(measure).observe(track);
  update(0);
  measure();
})();
