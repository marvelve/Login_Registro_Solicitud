
import api from "./api";

//crear solicitud (tipo + proyecto + servicios)
export const crearSolicitud = async (payload) => {
  const res = await api.post("/api/solicitudes", payload);
  return res.data;
};

// Obtener solicitud por id
export const obtenerSolicitud = async (idSolicitud) => {
  const res = await api.get(`/api/solicitudes/${idSolicitud}`);
  return res.data;
};

// Finalizar
export const enviarSolicitud = async (idSolicitud) => {
  const res = await api.patch(`/api/solicitudes/${idSolicitud}/enviar`);
  return res.data;
};