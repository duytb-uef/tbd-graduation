$('#quantity').textContent = 'Class of 2026 · ' + photos.length + ' photographs';
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}, {rootMargin:'0px 0px -5% 0px'});
photos.forEach((src, index) => {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.setAttribute('aria-label', 'View photograph ' + (index + 1));
  const image = new Image();
  image.loading = 'lazy';
  image.alt = 'Graduation photograph ' + (index + 1);
  if (dimensions[src]) {
    const [width, height] = dimensions[src];
    image.width = width;
    image.height = height;
  }
  image.src = printSource(src);
  const caption = document.createElement('span');
  caption.textContent = 'No. ' + pad(index + 1);
  tile.append(image, caption);
  tile.onclick = () => show(index);
  $('#photos').append(tile);
  observer.observe(tile);
  if (!reducedMotion.matches && matchMedia('(pointer:fine)').matches) {
    tile.onpointermove = e => {
      const r = tile.getBoundingClientRect();
      image.style.transform = 'rotateY(' + ((e.clientX-r.left)/r.width-.5)*6 + 'deg) scale(1.015)';
    };
    tile.onpointerleave = () => image.style.transform = '';
  }
});
