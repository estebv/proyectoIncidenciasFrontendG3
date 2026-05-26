const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

async function safeFetch(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Error en la API: ${response.status} ${response.statusText} ${body}`);
  }
  return response.json();
}

export async function obtenerIncidencias() {
  return safeFetch(`${BASE_URL}/incidencias`);
}

export async function crearIncidencia(data) {
  return safeFetch(`${BASE_URL}/incidencias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function actualizarIncidencia(id, data) {
  return safeFetch(`${BASE_URL}/incidencias/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function eliminarIncidencia(id) {
  await safeFetch(`${BASE_URL}/incidencias/${id}`, {
    method: 'DELETE',
  });
}
