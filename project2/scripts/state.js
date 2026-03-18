const state = {
  ciudades: [],
  cargando: false,
  error: null,
};

function obtenerEstado() {
  return { ...state, ciudades: [...state.ciudades] };
}

function agregarCiudad(datos) {
  const i = state.ciudades.findIndex(c => c.nombre.toLowerCase() === datos.nombre.toLowerCase());
  if (i !== -1) state.ciudades[i] = datos;
  else state.ciudades.unshift(datos);
}

function setCargando(valor) { state.cargando = valor; }
function setError(msg) { state.error = msg; }
function setCiudades(ciudades) { state.ciudades = ciudades; }
