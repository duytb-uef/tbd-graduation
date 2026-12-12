(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const css=document.createElement('style');css.textContent=`
.grand-finale{position:relative;isolation:isolate;min-height:100svh;display:grid;place-items:center;overflow:hidden;background:#080808;border-block:1px solid #d6bc8850}.finale-wall{position:absolute;inset:0;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;opacity:.28;transform:scale(1.1) rotate(-5deg);z-index:-2}.finale-wall img{width:100%;height:50svh;object-fit:contain;background:#14110d}.grand-finale:after{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse,#080808e8 0%,#08080899 45%,#08080820 80%)}.finale-copy{text-align:center;padding:20px;max-width:100%;color:#f4eee5}.finale-copy h2{font-size:min(9.8vw,10svh,115px);line-height:1.02;letter-spacing:-.05em;margin:24px 0;font-weight:400}.finale-copy em{color:#d6bc88}.finale-copy .finale-line{height:1px;width:100px;background:#d6bc88;margin:25px auto}.finale-copy p{font:11px Manrope,Arial;letter-spacing:.25em}.finale-copy button{margin-top:25px;background:#090909b0}.grand-finale.ready .finale-copy{animation:finaleRise 1.8s both}@keyframes finaleRise{from{opacity:0;transform:translateY(55px);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}.grand-finale.ready .finale-wall{animation:wallDrift 22s ease-in-out infinite alternate}@keyframes wallDrift{to{transform:scale(1.23) rotate(3deg)}}.gold-dust{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}.gold-dust i{position:absolute;width:2px;height:2px;background:#d6bc88;border-radius:50%;box-shadow:0 0 9px #e9c789;animation:dustFloat 5s linear infinite;opacity:0}@keyframes dustFloat{0%{transform:translateY(40px);opacity:0}35%{opacity:.8}100%{transform:translateY(-100px);opacity:0}}@media(max-width:700px){.finale-wall{grid-template-columns:repeat(2,1fr)}.finale-wall img{height:26svh}.finale-copy p{letter-spacing:.12em}}@media(prefers-reduced-motion:reduce){.gold-dust{display:none}.grand-finale *{animation:none!important}}
`;document.head.append(css);const photos=window.album.photos,section=document.createElement('section');section.className='grand-finale';const wall=document.createElement('div');wall.className='finale-wall';wall.setAttribute('aria-hidden','true');Array.from({length:8},(_,i)=>photos[Math.round(i*(photos.length-1)/7)]).forEach(src=>{const im=new Image();im.loading='lazy';im.src=printSource(src);im.alt='';wall.append(im)});section.append(wall);const copy=document.createElement('div');copy.className='finale-copy';copy.innerHTML='<small>A NOTE FROM DUY</small><h2>Behind this degree<br><em>are a thousand days<br>nobody saw.</em></h2><button id="letter" aria-haspopup="dialog">Open my letter &nbsp; ↗</button>';section.append(copy);document.querySelector('main').append(section);if(!reduced){const dust=document.createElement('div');dust.className='gold-dust';dust.setAttribute('aria-hidden','true');for(let i=0;i<32;i++){const p=document.createElement('i');p.style.left=(i*37%100)+'%';p.style.top=(i*53%100)+'%';p.style.animationDelay=-(i%9)*.7+'s';dust.append(p)}section.append(dust);}})();
const letter = document.createElement('dialog');
letter.id = 'note';
letter.lang = 'vi';
letter.setAttribute('aria-labelledby','greeting');
letter.innerHTML = `
  <form method="dialog"><button aria-label="Đóng thư">×</button></form>
  <small>Trần Bảo Duy &nbsp; / &nbsp; 2026</small>
  <h2 id="greeting">Gửi bạn,</h2>
  <p>Nếu sau này có ai hỏi ngày tốt nghiệp của mình trông thế nào, mình sẽ gửi họ những tấm ảnh này.</p>
  <p>Còn nếu họ hỏi mình nhớ gì nhất, chắc mình sẽ kể về những người đã ở bên mình từ khi chiếc áo này vẫn còn là một ước mơ.</p>
  <p>Cảm ơn bạn đã dừng lại ở đây, cùng mình thêm một chút.</p>
  <svg viewBox="0 0 182 96" role="img" aria-label="Duy">
    <path pathLength="1" d="M18 44 Q29 30 49 12 Q37 30 20 66 M7 34 C35 4 101 -3 72 32 C48 60 2 63 15 52 C20 48 43 52 55 49 C64 46 71 39 76 33 C58 57 72 54 87 33 Q74 55 91 43 L102 31 C85 55 104 47 117 30 C106 56 78 94 67 85 C55 73 114 43 174 31"/>
    <path pathLength="1" d="M14 75 Q65 58 154 55"/>
  </svg>`;
document.body.append(letter);
$('#letter').onclick = () => {
  letter.showModal();
  letter.scrollTop = 0;
};
