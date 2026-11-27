const API_URL = import.meta.env.VITE_API_URL;

export async function iniciarSesion(correo, clave) {
  const respuesta = await fetch(`${API_URL}/sesion`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      correo,
      clave,
    }),
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    const error = new Error("Error de autenticación");

    error.status = respuesta.status;
    error.datos = resultado;

    throw error;
  }

  return resultado;
}
export async function obtenerSesion() {
  const respuesta = await fetch(`${API_URL}/sesion`, {
    method: "GET",
    credentials: "include",
  });

  if (respuesta.status === 401) {
    return null;
  }

  if (!respuesta.ok) {
    throw new Error(`HTTP ${respuesta.status}`);
  }

  return await respuesta.json();
}

export async function cerrarSesion() {
  const respuesta = await fetch(`${API_URL}/sesion`, {
    method: "DELETE",
    credentials: "include",
  });

  if (respuesta.status !== 204) {
    throw new Error(`HTTP ${respuesta.status}`);
  }
}