// ----- Datos -----
const experiencias = [
  { id: 1, nombre: "Capillas de Mármol", categoria: "Navegación", lugar: "Puerto Río Tranquilo", precio: 35000, cuposDisponibles: 8, descripcion: "Navegación por el Lago General Carrera hasta las formaciones de mármol.", icono: "⛵" },
  { id: 2, nombre: "Trekking Cerro Castillo", categoria: "Trekking", lugar: "Villa Cerro Castillo", precio: 45000, cuposDisponibles: 6, descripcion: "Caminata por el sendero hacia el mirador del Cerro Castillo.", icono: "🥾" },
  { id: 3, nombre: "Navegación Laguna San Rafael", categoria: "Navegación", lugar: "Puerto Chacabuco", precio: 120000, cuposDisponibles: 12, descripcion: "Navegación hasta el ventisquero San Rafael.", icono: "🚢" },
  { id: 4, nombre: "Pesca con mosca Río Baker", categoria: "Pesca", lugar: "Cochrane", precio: 60000, cuposDisponibles: 4, descripcion: "Jornada de pesca con mosca en el Río Baker.", icono: "🎣" },
  { id: 5, nombre: "Kayak en los Fiordos", categoria: "Navegación", lugar: "Caleta Tortel", precio: 40000, cuposDisponibles: 5, descripcion: "Recorrido en kayak por los canales de Caleta Tortel.", icono: "🛶" },
  { id: 6, nombre: "Ruta del Queso y la Lana", categoria: "Cultura", lugar: "Chile Chico", precio: 20000, cuposDisponibles: 15, descripcion: "Visita a productores locales de queso y artesanía en lana.", icono: "🧀" }
];

// ----- Render -----
function renderExperiencias(lista) {
  const contenedor = document.getElementById("contenedorTarjetas");
  contenedor.innerHTML = "";

  lista.forEach(exp => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta";

    tarjeta.innerHTML = `
      <h3>${exp.icono} ${exp.nombre}</h3>
      <p>${exp.lugar} · ${exp.categoria}</p>
      <p>$${exp.precio} · Cupos: ${exp.cuposDisponibles}</p>
      <button class="boton-ver-mas">Ver más</button>
      <p class="descripcion">${exp.descripcion}</p>
    `;

    const boton = tarjeta.querySelector(".boton-ver-mas");
    const descripcion = tarjeta.querySelector(".descripcion");

    boton.addEventListener("click", () => {
      descripcion.classList.toggle("visible");
      boton.textContent = descripcion.classList.contains("visible") ? "Ver menos" : "Ver más";
    });

    contenedor.appendChild(tarjeta);
  });
}

// ----- Filtros -----
function filtrarPorCategoria(categoria) {
  const filtradas = categoria === "Todos"
    ? experiencias
    : experiencias.filter(exp => exp.categoria === categoria);
  renderExperiencias(filtradas);
}

function activarFiltros() {
  const botones = document.querySelectorAll(".filtro");
  botones.forEach(boton => {
    boton.addEventListener("click", () => {
      botones.forEach(b => b.classList.remove("activo"));
      boton.classList.add("activo");
      filtrarPorCategoria(boton.dataset.categoria);
    });
  });
}

// ----- Select del formulario -----
function poblarSelect() {
  const select = document.getElementById("experiencia");
  experiencias.forEach(exp => {
    const opcion = document.createElement("option");
    opcion.value = exp.id;
    opcion.textContent = exp.nombre;
    select.appendChild(opcion);
  });
}

// ----- Validación -----
function mostrarError(campo, mensaje) {
  document.getElementById("error-" + campo).textContent = mensaje;
}

function limpiarErrores() {
  document.querySelectorAll(".error").forEach(span => span.textContent = "");
}

function validarFormulario(event) {
  event.preventDefault();
  limpiarErrores();

  const nombre = document.getElementById("nombre").value.trim();
  const email = document.getElementById("email").value.trim();
  const idExperiencia = document.getElementById("experiencia").value;
  const personas = Number(document.getElementById("personas").value);

  let esValido = true;

  if (nombre === "") {
    mostrarError("nombre", "El nombre es obligatorio.");
    esValido = false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    mostrarError("email", "Ingresa un email válido.");
    esValido = false;
  }

  if (idExperiencia === "") {
    mostrarError("experiencia", "Selecciona una experiencia.");
    esValido = false;
  }

  const experienciaElegida = experiencias.find(exp => exp.id === Number(idExperiencia));

  if (!personas || personas < 1) {
    mostrarError("personas", "Ingresa un número de personas válido.");
    esValido = false;
  } else if (experienciaElegida && personas > experienciaElegida.cuposDisponibles) {
    mostrarError("personas", "No hay suficientes cupos disponibles.");
    esValido = false;
  }

  if (!esValido) return;

  descontarCupo(experienciaElegida.id, personas);

  const mensaje = document.getElementById("mensajeExito");
  mensaje.textContent = `Reserva confirmada para ${nombre}.`;
  mensaje.hidden = false;

  document.getElementById("formularioReserva").reset();
}

function descontarCupo(id, personas) {
  const experiencia = experiencias.find(exp => exp.id === id);
  experiencia.cuposDisponibles -= personas;
  filtrarPorCategoria(document.querySelector(".filtro.activo").dataset.categoria);
}

// ----- Inicio -----
renderExperiencias(experiencias);
activarFiltros();
poblarSelect();
document.getElementById("formularioReserva").addEventListener("submit", validarFormulario);
