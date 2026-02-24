import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import logo from "../imagenes/Logo_interivalle.jpg";

import FormObraBlanca from "./FormObraBlanca";
import FormCarpinteria from "./FormCarpinteria";
import FormVidrio from "./FormVidrio";
import FormMezon from "./FormMezon";

const Formularios = () => {
  const navigate = useNavigate();
  const [solicitud, setSolicitud] = useState(null);
  const [detalles, setDetalles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enviando, setEnviando] = useState(false);

  // Guardamos refs por cada idSolicitudServicio
  const formRefs = useRef({});

  useEffect(() => {
    const token = localStorage.getItem("token");
    const idSolicitud = localStorage.getItem("idSolicitud");

    if (!token || !idSolicitud) {
      alert("Falta token o idSolicitud. Vuelve a crear la solicitud.");
      navigate("/solicitud");
      return;
    }

    const cargar = async () => {
      try {
        const res = await api.get(`/api/solicitudes/${idSolicitud}`);
        setSolicitud(res.data);
        setDetalles(res.data?.solicitudServicios ?? []);
      } catch (err) {
        console.error(err);
        alert("No se pudo cargar la solicitud");
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [navigate]);

  const handleGuardarTodo = async () => {
    try {
      setEnviando(true);

      // 1) Ejecutar submit de cada formulario hijo (solo los que existan)
      const submits = Object.values(formRefs.current)
        .filter((r) => r?.submitForm)
        .map((r) => r.submitForm());

      if (submits.length === 0) {
        alert("No hay formularios para guardar.");
        return;
      }

      // Si algún form falla, Promise.all lanza error
      await Promise.all(submits);

      // 2) Generar PDF de la solicitud completa (AJUSTA endpoint)
      const idSolicitud = localStorage.getItem("idSolicitud");

      const pdfRes = await api.get(`/api/cotizaciones/${idSolicitud}/pdf`, {
        responseType: "blob",
      });

      const pdfBlob = new Blob([pdfRes.data], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);

      // 3) Navegar a vista PDF
      navigate("/cotizacion-pdf", { state: { pdfUrl, idSolicitud } });

    } catch (err) {
      console.error(err);
      alert(
        err?.response?.data?.message ||
          "No se pudo guardar o generar el PDF. Revisa consola y backend."
      );
    } finally {
      setEnviando(false);
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Cargando...</p>;

  return (
    <div className="page-container">
      <div className="card">
        <button type="button" className="btn-cerrar" onClick={() => navigate("/")}>
          X
        </button>

        <div className="logo-container">
          <img src={logo} className="logo-interivalle" alt="Interivalle" />
        </div>

        <h2 className="titulo">Formularios</h2>

        <p><b>Solicitud #{solicitud?.idSolicitud}</b></p>
        <p><b>Proyecto:</b> {solicitud?.nombreProyecto}</p>

        <hr />

        {detalles.length === 0 ? (
          <p>No hay servicios para mostrar.</p>
        ) : (
          detalles.map((d) => {
            const key = d.idSolicitudServicio;

            return (
              <div key={key} style={{ marginBottom: 20 }}>
                <h3>{d.nombreServicio} ({d.estado})</h3>

                {Number(d.idServicio) === 1 && (
                  <FormObraBlanca
                    ref={(el) => (formRefs.current[key] = el)}
                    idSolicitudServicio={key}
                  />
                )}

                {Number(d.idServicio) === 2 && (
                  <FormCarpinteria
                    ref={(el) => (formRefs.current[key] = el)}
                    idSolicitudServicio={key}
                  />
                )}

                {Number(d.idServicio) === 3 && (
                  <FormVidrio
                    ref={(el) => (formRefs.current[key] = el)}
                    idSolicitudServicio={key}
                  />
                )}

                {Number(d.idServicio) === 4 && (
                  <FormMezon
                    ref={(el) => (formRefs.current[key] = el)}
                    idSolicitudServicio={key}
                  />
                )}
              </div>
            );
          })
        )}

        <button
          type="button"
          className="btn btn-primary"
          style={{ marginTop: 10 }}
          onClick={handleGuardarTodo}
          disabled={enviando}
        >
          {enviando ? "Enviando..." : "Guardar todo y Enviar"}
        </button>
      </div>
    </div>
  );
};

export default Formularios;