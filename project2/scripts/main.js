async function buscarCiudad(nombre) {
  ocultarError();
  setCargando(true);
  mostrarCargando(true);
  actualizarBoton(true);

  try {
    const coords = await obtenerCoordenadas(nombre);
    const clima = await obtenerClima(coords.latitud, coords.longitud, coords.timezone);
    const info = interpretarCodigoClima(clima.codigoClima);

    const ciudad = {
      nombre: coords.nombre, pais: coords.pais,
      temperatura: clima.temperatura, viento: clima.viento,
      codigoClima: clima.codigoClima, descripcionClima: info.descripcion,
      emojiClima: info.emoji, hora: clima.hora,
      horaFormateada: formatearHora(clima.hora),
      unidadTemp: clima.unidadTemp, unidadViento: clima.unidadViento,
    };

    agregarCiudad(ciudad);
    const { ciudades } = obtenerEstado();
    guardarCiudades(ciudades);
    renderizarCiudades(ciudades);
  } catch (e) {
    setError(e.message);
    mostrarError(e.message);
  } finally {
    setCargando(false);
    mostrarCargando(false);
    actualizarBoton(false);
  }
}

function configurarEventos() {
  document.getElementById("formulario-busqueda").addEventListener("submit", function(e) {
    e.preventDefault();
    const input = document.getElementById("input-ciudad");
    const nombre = input.value.trim();
    if (!nombre) { mostrarError("Por favor escribe el nombre de una ciudad."); return; }
    buscarCiudad(nombre);
    input.value = "";
  });
}

function iniciarApp() {
  const guardadas = cargarCiudades();
  setCiudades(guardadas);
  renderizarCiudades(guardadas);
  configurarEventos();
}

document.addEventListener("DOMContentLoaded", iniciarApp);
