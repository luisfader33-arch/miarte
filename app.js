/* Mi arte — galería */
const WORKS = [
  {
    "src": "img/eugenia.jpg",
    "title": "Eugenia",
    "cap": "Retrato en perfil",
    "novela": "Dibujo propio",
    "desc": "Retrato de Eugenia en perfil, dibujado con la delicadeza de un estudio académico: cabello largo con flequillo y una mirada serena, pensativa."
  },
  {
    "src": "img/jenia.jpg",
    "title": "Jenia",
    "cap": "Hojas de otoño",
    "novela": "Dibujo propio",
    "desc": "Jenia sonríe entre hojas de otoño; una de ellas le cruza el ojo como una idea perdida. Color intenso y trazos expresivos."
  },
  {
    "src": "img/natalia.jpg",
    "title": "Natalia",
    "cap": "Lápices sobre la mesa",
    "novela": "Dibujo propio",
    "desc": "Retrato de Natalia en pastel: larga cabellera castaña, vestido granate y la sonrisa tranquila de siempre. Sobre el fondo verde descansan los lápices que la dibujaron."
  },
  {
    "src": "img/natalia2.jpg",
    "title": "Natalia II",
    "cap": "La mano al oído",
    "novela": "Dibujo propio",
    "desc": "Segundo retrato de Natalia: ojos verdes, una sonrisa leve y la mano junto al oído, como si quisiera escuchar mejor lo que viene."
  },
  {
    "src": "img/bogatyr.jpg",
    "title": "Bogatyr",
    "cap": "El guerrero saluda",
    "novela": "Dibujo propio",
    "desc": "Un bogatyr de armadura azul y barba espesa saluda al frente. Boceto con tintas firmes y brillos vivos."
  },
  {
    "src": "img/venecia.jpg",
    "title": "Venecia",
    "cap": "Luces sobre el agua",
    "novela": "Dibujo propio",
    "desc": "Un puente sobre el canal y las casas encendidas: colores cálidos y pinceladas sueltas hacen vibrar la noche veneciana sobre el agua."
  },
  {
    "src": "img/agua-francia.jpg",
    "title": "Agua en Francia",
    "cap": "Paseo por el canal",
    "novela": "Dibujo propio",
    "desc": "Casas de entramado junto al canal, árboles en flor y gente que camina sin apuro. Dibujo a colores con trazos vivos, al estilo de los pueblos franco-europeos."
  },
  {
    "src": "img/luda.jpg",
    "title": "Luda",
    "cap": "Sonrisa pelirroja",
    "novela": "Dibujo propio",
    "desc": "Retrato de Luda, pelirroja y sonriente, dibujado con lápices y pastel sobre un fondo verde sencillo."
  },
  {
    "src": "img/lucie.jpg",
    "title": "Lucie",
    "cap": "Retrato en tinta azul",
    "novela": "Dibujo propio",
    "desc": "Lucie, sonriendo, dibujada íntegramente con bolígrafo azul: trazo rápido, expresivo y con carácter."
  },
  {
    "src": "img/messi.jpg",
    "title": "Messi",
    "cap": "Perfil albiceleste",
    "novela": "Dibujo propio",
    "desc": "Boceto del número 10 argentino: perfil con barba y camiseta albiceleste, líneas rápidas y un toque de acuarela."
  },
  {
    "src": "img/moscu.jpg",
    "title": "Moscú",
    "cap": "La Plaza Roja",
    "novela": "Dibujo propio",
    "desc": "La torre Spasskaya del Kremlin y la catedral de San Basilio, dibujadas con rojos, azules y violetas eléctricos: Moscú al estilo del artista."
  },
  {
    "src": "img/nadia.jpg",
    "title": "Nadia",
    "cap": "La flor frente al rostro",
    "novela": "Dibujo propio",
    "desc": "Nadia, de flequillo recto y cabello oscuro, sostiene una flor brillante frente a la cara; dibujo en color con sombras expresivas."
  },
  {
    "src": "img/petersburgo.jpg",
    "title": "San Petersburgo en invierno",
    "cap": "Viento sobre las torres",
    "novela": "Dibujo propio",
    "desc": "Un campanario entre tejados puntiagudos, dibujado con trazos rojos y azules que parecen arrastrados por el viento del invierno petrogradense."
  },
  {
    "src": "img/metro.jpg",
    "title": "Fallo en el metro",
    "cap": "El vagón que sonríe",
    "novela": "Dibujo propio",
    "desc": "Un vagón de metro con pasajeros de caricatura: cada uno con su humor, entre la risa y la resignación. Síntoma clásico del subte."
  },
  {
    "src": "img/tango.jpg",
    "title": "Tango",
    "cap": "Un abrazo cerrado",
    "novela": "Dibujo propio",
    "desc": "Pareja bailando tango en un abrazo cerrado; tinta y tramado a mano, sin color. Toda la intensidad del milonguero en dos figuras."
  },
  {
    "src": "img/usadba.jpg",
    "title": "La casa del escritor",
    "cap": "Verde alrededor",
    "novela": "Dibujo propio",
    "desc": "Una casa de dos pisos con veranda, perdida entre árboles y verde: la quinta soñada donde un escritor se recluye a escribir."
  },
  {
    "src": "img/ave-fenix.webp",
    "title": "Ave Fénix",
    "cap": "Vuelo de brasas",
    "novela": "Dibujo propio",
    "desc": "Un fénix en pleno vuelo, plumas naranjas contra un cielo oscuro sembrado de chispas; ilustración digital expresiva."
  },
  {
    "src": "img/champu.webp",
    "title": "Sumergible",
    "cap": "Reaparición en el mar",
    "novela": "Dibujo propio",
    "desc": "Una cápsula subacuática futurista sube a la superficie: mar, nubes y una luz fría. Concept-art con paleta azul y blanca."
  },
  {
    "src": "img/chica-ave.webp",
    "title": "La chica y el ave",
    "cap": "Mirando hacia arriba",
    "novela": "Dibujo propio",
    "desc": "Una niña pequeña observa, quieta, a una gran ave oscura que la sobrevuela. Tramos sencillos, colores difuminados, aire de cuento."
  },
  {
    "src": "img/chica-dragon.webp",
    "title": "La sirena y el dragón",
    "cap": "Marea dorada",
    "novela": "Dibujo propio",
    "desc": "Una sirena flota en el agua mirando a un dragón dorado de crin de fuego; montes de niebla y criaturas marinas completan la escena."
  },
  {
    "src": "img/chica-espada.webp",
    "title": "Chica con espada",
    "cap": "Calma antes del asalto",
    "novela": "Dibujo propio",
    "desc": "Una chica pelirroja sostiene una espada casi tan grande como ella, serena y lista. Boceto con color apagado y líneas vivas."
  },
  {
    "src": "img/grifo.webp",
    "title": "El grifo",
    "cap": "El centinela del acantilado",
    "novela": "Dibujo propio",
    "desc": "Un grifo — mitad león, mitad águila — de centinela sobre la roca; esbozo a mano con acuarelas suaves al fondo."
  },
  {
    "src": "img/muneco.webp",
    "title": "Muñeco de nieve",
    "cap": "Gorra roja en el campo",
    "novela": "Dibujo propio",
    "desc": "Un muñeco de nieve de gorra roja, con zanahoria y ramas de brazos, en un campo nevado; detrás, una casita con humo. Escena cálida y amable."
  },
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
