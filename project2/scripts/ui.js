const elResultados = document.getElementById("resultados");
const elError = document.getElementById("mensaje-error");
const elCargando = document.getElementById("cargando");
const elSinDatos = document.getElementById("sin-datos");

function mostrarCargando(v) { elCargando.style.display = v ? "flex" : "none"; }
function ocultarError() { elError.style.display = "none"; }

function mostrarError(msg) {
  elError.textContent = msg;
  elError.style.display = "block";
  setTimeout(() => elError.style.display = "none", 5000);
}

function actualizarBoton(cargando) {
  const btn = document.getElementById("btn-buscar");
  btn.textContent = cargando ? "Buscando..." : "Buscar";
  btn.disabled = cargando;
}

function renderizarCiudades(ciudades) {
  elResultados.innerHTML = "";
  elSinDatos.style.display = (!ciudades || ciudades.length === 0) ? "block" : "none";
  if (!ciudades?.length) return;
  ciudades.forEach(c => elResultados.appendChild(crearTarjeta(c)));
}

function crearTarjeta(c) {
  const div = document.createElement("div");
  div.classList.add("tarjeta");
  if (c.temperatura <= 0) div.classList.add("frio-extremo");
  else if (c.temperatura <= 15) div.classList.add("frio");
  else if (c.temperatura <= 25) div.classList.add("templado");
  else div.classList.add("calido");

  div.innerHTML = `
    <div class="tarjeta-cabecera">
      <div><h2 class="ciudad-nombre">${c.nombre}</h2><span class="ciudad-pais">${c.pais}</span></div>
      <span class="clima-emoji">${c.emojiClima}</span>
    </div>
    <div class="temperatura-principal">
      <span class="temperatura-numero">${c.temperatura}</span>
      <span class="temperatura-unidad">${c.unidadTemp}</span>
    </div>
    <p class="clima-descripcion">${c.descripcionClima}</p>
    <div class="datos-extra">
      <div class="dato"><span class="dato-icono">💨</span><div class="dato-texto"><span class="dato-label">Viento</span><span class="dato-valor">${c.viento} ${c.unidadViento}</span></div></div>
      <div class="dato"><span class="dato-icono">🕐</span><div class="dato-texto"><span class="dato-label">Medición</span><span class="dato-valor">${c.horaFormateada}</span></div></div>
    </div>`;
  return div;
}
