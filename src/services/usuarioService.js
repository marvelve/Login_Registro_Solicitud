import api from "./api";

export const registrarUsuario = async (payload) => {
  // Devuelve res.data (el backend puede devolver usuario/mensaje)
  const res = await api.post("/api/auth/register", payload);
  return res.data;
};

export const loginUsuario = async (payload) => {
  const res = await api.post("/api/auth/login", payload);

  // Puede venir como { token: "..." } o directamente "..."
  let token = res.data?.token ?? res.data;

  // Normaliza: si viene "Bearer xxx", guarda solo "xxx"
  if (typeof token === "string" && token.startsWith("Bearer ")) {
    token = token.replace("Bearer ", "").trim();
  }

  if (token) {
    localStorage.setItem("token", token);             // guardado limpio
    localStorage.setItem("correo", payload.correoUsuario);
  }

  return res.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("correo");
};