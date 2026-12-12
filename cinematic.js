const $ = selector => document.querySelector(selector);
const {photos, hero: covers} = window.album;
const pad = n => String(n).padStart(2, '0');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const cover = $('.cover');
const portrait = new Image();
portrait.alt = 'Trần Bảo Duy · Class of 2026';
portrait.fetchPriority = 'high';
portrait.className = 'wide';
portrait.onload = () => {
  portrait.className = portrait.naturalWidth > portrait.naturalHeight ? 'wide' : 'portrait';
};
function printSource(src) {
  return dimensions[src] ? src.replace('images/', 'prints/') + '.webp' : src;
}
portrait.src = printSource(covers[0]);
cover.append(portrait);
cover.onclick = () => show(photos.indexOf(covers[0]));
