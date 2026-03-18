const CLAVE = "dashboard_clima_ciudades";

function guardarCiudades(ciudades) {
  try { localStorage.setItem(CLAVE, JSON.stringify(ciudades)); }
  catch (e) { console.error("Error al guardar:", e); }
}

function cargarCiudades() {
  try {
    const data = localStorage.getItem(CLAVE);
    return data ? JSON.parse(data) : [];
  } 
  catch (e) { 
    return []; 
  }
}
