const URL_GEO = "https://geocoding-api.open-meteo.com/v1/search";
const URL_CLIMA = "https://api.open-meteo.com/v1/forecast";

async function obtenerCoordenadas(nombre) {
  const res = await fetch(`${URL_GEO}?name=${encodeURIComponent(nombre)}&count=1&language=es`);
  if (!res.ok) throw new Error("Error al conectar con la API");
  const datos = await res.json();
  if (!datos.results?.length) throw new Error(`No se encontró la ciudad: "${nombre}"`);
  const c = datos.results[0];
  return { nombre: c.name, pais: c.country || "", latitud: c.latitude, longitud: c.longitude, timezone: c.timezone || "auto" };
}

async function obtenerClima(lat, lon, timezone) {
  const params = "temperature_2m,wind_speed_10m,weather_code";
  const res = await fetch(`${URL_CLIMA}?latitude=${lat}&longitude=${lon}&current=${params}&timezone=${encodeURIComponent(timezone)}`);
  if (!res.ok) throw new Error("Error HTTP " + res.status + " al obtener clima");
  const datos = await res.json();
  if (!datos.current) throw new Error("La API no devolvió datos de clima");
  const a = datos.current;
  return {
    temperatura: a.temperature_2m,
    viento: a.wind_speed_10m,
    codigoClima: a.weather_code,
    hora: new Date().toISOString(),
    unidadTemp: datos.current_units?.temperature_2m || "°C",
    unidadViento: datos.current_units?.wind_speed_10m || "km/h",
  };
}

function interpretarCodigoClima(codigo) {
  const codigos = {
    0: ["Cielo despejado", "☀️"], 
    1: ["Mayormente despejado", "🌤️"],
    2: ["Parcialmente nublado", "⛅"], 
    3: ["Nublado", "☁️"],
    45: ["Neblina", "🌫️"], 
    48: ["Neblina con escarcha", "🌫️"],
    51: ["Llovizna ligera", "🌦️"], 
    53: ["Llovizna moderada", "🌦️"], 
    55: ["Llovizna intensa", "🌧️"],
    61: ["Lluvia ligera", "🌧️"], 
    63: ["Lluvia moderada", "🌧️"], 
    65: ["Lluvia intensa", "🌧️"],
    71: ["Nevada ligera", "🌨️"], 
    73: ["Nevada moderada", "❄️"], 
    75: ["Nevada intensa", "❄️"],
    80: ["Chubascos ligeros", "🌦️"], 
    81: ["Chubascos moderados", "🌧️"], 
    82: ["Chubascos fuertes", "⛈️"],
    95: ["Tormenta eléctrica", "⛈️"], 
    96: ["Tormenta con granizo", "⛈️"], 
    99: ["Tormenta fuerte con granizo", "🌩️"],
  };
  const r = codigos[codigo] || ["Clima desconocido", "🌡️"];
  return { descripcion: r[0], emoji: r[1] };
}

function formatearHora(horaISO) {
  try {
    return new Date(horaISO).toLocaleString("es-CO", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch { return horaISO; }
}
