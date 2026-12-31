// Fecha de inicio: 31 de marzo de 2025 (mes 2 porque en JS enero = 0)
const FECHA_INICIO = new Date(2025, 2, 31, 0, 0, 0);

const cartas = [
  {
    id: 1,
    titulo: "Para cuando necesites recordar lo mucho que te amo quiero y adoro",
    fecha: "31 de diciembre de 2026",
    etiqueta: "Cotidianas",
    extracto: "Una nota corta para cerrar el año agradeciendo todo lo que hemos vivido.",
    firma: "Con todo mi amor, Diego.",
    parrafos: [
      "Quise armar este pequeño espacio solo para nosotros, donde pueda dejarte cartas sin importar la fecha.",
      "Gracias por estar conmigo en los días tranquilos y también en los más pesados. Cada recuerdo que vamos sumando vale oro para mí.",
      "Prometo seguir llenando esta página con nuevas razones por las que me alegra tanto caminar contigo."
    ]
  },
  {
    id: 2,
      {
    id: 4,
    titulo: "Todo lo que nos dejó este 2026",
    fecha: "31 de diciembre de 2026",
    etiqueta: "Fechas especiales",
    extracto: "Un resumen de nuestros viajes, descubrimientos y todas las comidas ricas de este año.",
    firma: "Por muchos años más comiendo y viajando juntos, Diego.",
    parrafos: [
      "Si miro hacia atrás y pienso en este 2026, me sale una sonrisa al tiro. No solo por el tiempo que ya llevamos desde aquel 31 de marzo de 2025, sino por la cantidad de recuerdos nuevos que sumamos en estos doce meses.",
      "Gracias por cada viaje que hicimos juntos, por las risas en el camino y por animarte a descubrir lugares y cosas nuevas conmigo. A tu lado hasta el plan más improvisado termina siendo el mejor panorama.",
      "Y bueno, imposible no mencionar un clásico nuestro: todo lo que comimos este año jajaja. Ya sea probando algo distinto o repitiendo nuestros favoritos de siempre, cualquier comida sabe mejor cuando es contigo y nos quedamos conversando de la vida.",
      "Ojalá el 2027 venga igual o mejor: con más rutas por recorrer, más cosas por descubrir y, obviamente, muchos más antojos compartidos. Gracias por hacer de este año uno inolvidable."
    ]
  },

];

function actualizarContador() {
  const ahora = new Date();
  const diffMs = Math.max(0, ahora - FECHA_INICIO);
  const totalDias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diffMs / (1000 * 60)) % 60);

  document.getElementById("dias-juntos").textContent = totalDias.toLocaleString("es-CL");
  document.getElementById("tiempo-detalle").textContent = `${horas} h · ${minutos} min`;
}

const gridCartas = document.getElementById("grid-cartas");
const filtrosContenedor = document.getElementById("filtros");
const modal = document.getElementById("modal-carta");
const cerrarModalBtn = document.getElementById("cerrar-modal");
const cerrarFondo = document.getElementById("cerrar-fondo");

const modalFecha = document.getElementById("modal-fecha");
const modalTitulo = document.getElementById("modal-titulo");
const modalContenido = document.getElementById("modal-contenido");
const modalFirma = document.getElementById("modal-firma");

let filtroActual = "Todas";

function renderFiltros() {
  const etiquetas = ["Todas", ...new Set(cartas.map(c => c.etiqueta))];
  filtrosContenedor.innerHTML = etiquetas
    .map(
      etiqueta => `
        <button class="btn-filtro ${etiqueta === filtroActual ? "activo" : ""}" data-etiqueta="${etiqueta}">
          ${etiqueta}
        </button>`
    )
    .join("");

  filtrosContenedor.querySelectorAll(".btn-filtro").forEach(btn => {
    btn.addEventListener("click", () => {
      filtroActual = btn.dataset.etiqueta;
      renderFiltros();
      renderCartas();
    });
  });
}

function renderCartas() {
  const filtradas = filtroActual === "Todas"
    ? cartas
    : cartas.filter(c => c.etiqueta === filtroActual);

  gridCartas.innerHTML = filtradas
    .map(
      carta => `
        <article class="tarjeta-carta" data-id="${carta.id}">
          <span class="tarjeta-etiqueta">${carta.etiqueta}</span>
          <h3>${carta.titulo}</h3>
          <span class="tarjeta-fecha">${carta.fecha}</span>
          <p class="tarjeta-extracto">${carta.extracto}</p>
        </article>`
    )
    .join("");

  gridCartas.querySelectorAll(".tarjeta-carta").forEach(card => {
    card.addEventListener("click", () => {
      const id = Number(card.dataset.id);
      const carta = cartas.find(c => c.id === id);
      if (carta) abrirCarta(carta);
    });
  });
}

function abrirCarta(carta) {
  modalFecha.textContent = carta.fecha;
  modalTitulo.textContent = carta.titulo;
  modalContenido.innerHTML = carta.parrafos.map(p => `<p>${p}</p>`).join("");
  modalFirma.textContent = carta.firma;
  modal.classList.remove("oculto");
  document.body.style.overflow = "hidden";
}

function cerrarCarta() {
  modal.classList.add("oculto");
  document.body.style.overflow = "";
}

cerrarModalBtn.addEventListener("click", cerrarCarta);
cerrarFondo.addEventListener("click", cerrarCarta);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.classList.contains("oculto")) {
    cerrarCarta();
  }
});

actualizarContador();
setInterval(actualizarContador, 60000);
renderFiltros();
renderCartas();
