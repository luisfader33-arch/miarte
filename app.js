/* Mi arte — galería */
const WORKS = [
  {
    "src": "img/faro-en-la-niebla.jpg",
    "title": "Faro en la niebla",
    "cap": "La bahía al anochecer",
    "novela": "Universo de Sinea",
    "desc": "El Faro di Ael sobre la bahía, cuando la niebla baja y la ciudad guarda silencio. Puerto, río y una luz que no se apaga: el aire de las novelas de Sinea."
  },
  {
    "src": "img/natalia-balcon-venecia.jpg",
    "title": "La máscara de Natalia",
    "cap": "Venecia, noche de luna",
    "novela": "La Maschera di Venezia",
    "desc": "Natalia veneciana — cabellos castaños, ojos azules, la máscara con plata y piedras azules en la mano — en el balcón sobre el Gran Canal, bajo luna llena. La misma Natalia de la portada de la novela."
  },
  {
    "src": "img/natalia-y-el-zorro.jpg",
    "title": "Natalia y el zorro",
    "cap": "Nieve en la ventana",
    "novela": "Ondas de amor",
    "desc": "La otra Natalia — pelirroja, de una sola trenza — con su zorro junto a la ventana nevada, mientras el viejo receptor enciende su luz ámbar. Es la protagonista de «Ondas de amor»."
  },
  {
    "src": "img/sofia-y-el-arpa.jpg",
    "title": "Sofía y el arpa",
    "cap": "Ondas de ámbar",
    "novela": "Universo de Sinea",
    "desc": "Sofía, pelirroja con pecas, toca el arpa en la oscuridad del estudio; del arpa salen las mismas ondas de luz que lleva la señal de Radio Fader."
  },
  {
    "src": "img/el-mundo-bajo-la-lupa.jpg",
    "title": "El mundo bajo la lupa",
    "cap": "Una nota dorada",
    "novela": "«Опасное свидание» · Cita peligrosa",
    "desc": "Vasily, el investigador de la psicología femenina de la novela «Опасное свидание», examina con su lupa de cobre una nota dorada que flota en el estudio nocturno."
  },
  {
    "src": "img/estudio-de-noche.jpg",
    "title": "Estudio de noche",
    "cap": "El aire de medianoche",
    "novela": "Universo de Sinea · Radio Sinea 101.3",
    "desc": "La lámpara roja encendida, el micrófono listo y la ciudad dormida detrás de la ventana: el estudio de Radio Sinea en pleno turno de noche."
  },
  {
    "src": "img/ondas-de-amor.jpg",
    "title": "Ondas de amor",
    "cap": "El faro que señala",
    "novela": "Ondas de amor",
    "desc": "Una figura en el risco mira la ciudad desde el faro, mientras ondas de luz recorren el cielo y el agua, como una señal de radio convertida en luz. La imagen lleva el título de la historia."
  },
  {
    "src": "img/despues-de-la-lluvia.jpg",
    "title": "Después de la lluvia",
    "cap": "Faroles en el asfalto",
    "novela": "Universo de Sinea",
    "desc": "Una calle empedrada de Sinea tras la lluvia: faroles reflejados en el asfalto mojado, una silueta con paraguas y la niebla de siempre."
  },
  {
    "src": "img/el-puente-de-la-luna.jpg",
    "title": "El puente de la luna",
    "cap": "Roberto y Natalia",
    "novela": "La Maschera di Venezia",
    "desc": "Roberto sobre el puente, mirando desde lejos a Natalia en el balcón de enfrente. Toda la distancia de Venecia — y toda la luna — entre los dos."
  },
  {
    "src": "img/bahia-al-alba.jpg",
    "title": "Bahía al alba",
    "cap": "El puerto despierta",
    "novela": "Universo de Sinea",
    "desc": "Amanecer sobre la bahía: la niebla se disuelve sobre el agua, el viejo puerto despierta y la cúpula de la observatorio asoma sobre la colina, con el faro aún encendido."
  }
];

const grid = document.getElementById('grid');
WORKS.forEach((w, i) => {
  const card = document.createElement('button');
  card.className = 'card';
  card.setAttribute('aria-label', w.title);
  card.innerHTML = `<img src="${w.src}" alt="${w.title}" loading="lazy" decoding="async">
    <span class="idx">${String(i+1).padStart(2,'0')} / ${String(WORKS.length).padStart(2,'0')}</span>
    <span class="cap"><h3>${w.title}</h3><p>${w.cap}</p><span class="nov">${w.novela}</span></span>`;
  card.addEventListener('click', () => open(w, i));
  grid.appendChild(card);
});

const lb = document.getElementById('lb'), lbImg = document.getElementById('lb-img'),
      lbCap = document.getElementById('lb-cap');
let cur = -1;

function open(w, i){ cur = i; render(); lb.hidden = false; document.body.style.overflow = 'hidden'; }
function close(){ lb.hidden = true; document.body.style.overflow = ''; cur = -1; }
function render(){
  const w = WORKS[cur];
  lbImg.src = w.src; lbImg.alt = w.title;
  lbCap.innerHTML = `<strong>${w.title}</strong><span class="nov">${w.novela}</span><span class="dsc">${w.desc}</span>`;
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
