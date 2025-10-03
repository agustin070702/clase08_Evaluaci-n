
const trabajos = [
  {
    nombre: "UX/UI Tap In",
    base: "fotocelulartapin",
    descripcion: "Diseño de la interfaz actual para mi emprendimiento Tap In, una app que permite pedir comida dentro de algunos campus universitarios."
  },
   {
    nombre: "Brranding Mido",
    base: "271shots_so",
    descripcion: "Sistema de identidad: logotipo, paleta cromática y aplicaciones básicas para redes."
  },
  
   {
    nombre: "UX/UI Mido",
    base: "fotomido",
    descripcion: "Diseño de la interfaz para Mido, una app de domótica que permite controlar luces, riego y seguridad del hogar desde el celular con una experiencia simple e intuitiva."
  },

    {
    nombre: "Folleto Coltauco",
    base: "151shots_so",
    descripcion: "Diseño de un folleto informativo sobre medidas de resguardo frente a desastres naturales en Coltauco, pensado para orientar a la comunidad local de manera clara y accesible."
  },

   {
    nombre: "Identidad para Museos en Vitacura",
    base: "Tote_Bag_Mano_2-removebg-preview",
    descripcion: "Proyecto de identidad visual para los museos de Vitacura, desarrollando un sistema gráfico coherente que refuerza la cultura y el patrimonio local."
  },

   {
    nombre: "Gráficas para Columna Deportiva",
    base: "491shots_so",
    descripcion: "Serie de piezas gráficas para una columna deportiva en Instagram sobre la Premier League, enfocadas en transmitir datos y resultados con un estilo dinámico y atractivo."
  },


  
];


document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("portafolio");
  if (!grid) return;
  grid.innerHTML = "";

  trabajos.forEach((t) => {
    const card = document.createElement("div");
    card.className = "gallery-item";

   
    const img = document.createElement("img");
    img.alt = t.nombre;
    img.loading = "lazy";

    const tryExts = ["jpg", "jpeg", "png", "webp", "JPG", "PNG"];
    let idx = 0;

    const tryNext = () => {
      if (idx >= tryExts.length) {
       
        const ph = document.createElement("div");
        ph.style.width = "100%";
        ph.style.aspectRatio = "1 / 1";
        ph.style.background = "#eee";
        ph.style.display = "grid";
        ph.style.placeItems = "center";
        ph.style.color = "#999";
        ph.style.fontSize = "14px";
        ph.textContent = "imagen no encontrada";
        card.prepend(ph);
        return;
      }
      const ext = tryExts[idx++];
      img.src = `img/${t.base}.${ext}`;
    };

    img.onerror = tryNext;
    img.onload = () => { /* cargó ok */ };

 
    tryNext();

  
    const overlay = document.createElement("div");
    overlay.className = "gallery-overlay";

    const h3 = document.createElement("h3");
    h3.textContent = t.nombre;

    const p = document.createElement("p");
    p.textContent = t.descripcion;

    overlay.append(h3, p);
    card.append(img, overlay);
    grid.appendChild(card);
  });
});
