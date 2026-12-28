/* Mi arte — galería */
const WORKS = [
  [
    "img/faro-en-la-niebla.jpg",
    "Faro en la niebla",
    "La bahía al anochecer"
  ],
  [
    "img/natalia-balcon-venecia.jpg",
    "La máscara de Natalia",
    "Venecia, noche de luna"
  ],
  [
    "img/natalia-y-el-zorro.jpg",
    "Natalia y el zorro",
    "Nieve en la ventana"
  ],
  [
    "img/sofia-y-el-arpa.jpg",
    "Sofía y el arpa",
    "Ondas de ámbar"
  ],
  [
    "img/el-mundo-bajo-la-lupa.jpg",
    "El mundo bajo la lupa",
    "Una nota dorada"
  ],
  [
    "img/estudio-de-noche.jpg",
    "Estudio de noche",
    "El aire de medianoche"
  ],
  [
    "img/ondas-de-amor.jpg",
    "Ondas de amor",
    "El faro que señala"
  ],
  [
    "img/despues-de-la-lluvia.jpg",
    "Después de la lluvia",
    "Faroles en el asfalto"
  ],
  [
    "img/el-puente-de-la-luna.jpg",
    "El puente de la luna",
    "Roberto y Natalia"
  ],
  [
    "img/bahia-al-alba.jpg",
    "Bahía al alba",
    "El puerto despierta"
  ]
];

const grid = document.getElementById('grid');
WORKS.forEach(([src, title, cap], i) => {
  const card = document.createElement('button');
  card.className = 'card';
  card.setAttribute('aria-label', title);
  card.innerHTML = `<img src="${src}" alt="${title}" loading="lazy" decoding="async">
    <span class="idx">${String(i+1).padStart(2,'0')} / ${String(WORKS.length).padStart(2,'0')}</span>
    <span class="cap"><h3>${title}</h3><p>${cap}</p></span>`;
  card.addEventListener('click', () => open(i));
  grid.appendChild(card);
});

const lb = document.getElementById('lb'), lbImg = document.getElementById('lb-img'),
      lbCap = document.getElementById('lb-cap');
let cur = -1;

function open(i){ cur = i; render(); lb.hidden = false; document.body.style.overflow = 'hidden'; }
function close(){ lb.hidden = true; document.body.style.overflow = ''; cur = -1; }
function render(){
  const [src, title, cap] = WORKS[cur];
  lbImg.src = src; lbImg.alt = title;
  lbCap.innerHTML = `<strong>${title}</strong>${cap}`;
}
function step(d){ cur = (cur + d + WORKS.length) % WORKS.length; render(); }

document.querySelector('.lb-x').addEventListener('click', close);
document.querySelector('.lb-prev').addEventListener('click', () => step(-1));
document.querySelector('.lb-next').addEventListener('click', () => step(1));
lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
document.addEventListener('keydown', (e) => {
  if (lb.hidden) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

document.getElementById('year').textContent = new Date().getFullYear();
