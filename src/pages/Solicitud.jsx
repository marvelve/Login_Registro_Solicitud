import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import logo from "../imagenes/Logo_interivalle.jpg";

const Solicitud = () => {
  const navigate = useNavigate();

  const [tipo, setTipo] = useState("");              // "COTIZACION" | "VISITA"
  const [servicios, setServicios] = useState([]);    // [1,2,3...]
  const [nombreProyecto, setNombreProyecto] = useState("");

  // PROTECCIÓN DE SESIÓN
  useEffect(() => {
    const token = localStorage.getItem("token");
    const correo = localStorage.getItem("correo");

    if (!token || !correo) {
      alert("Debe iniciar sesión primero");
      navigate("/login");
    }
  }, [navigate]);

  // Manejo de checks (asegurar números)
  const handleCheck = (value) => {
    const id = Number(value);

    setServicios((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const enviarSolicitud = async () => {
    if (!tipo) {
      alert("Debe seleccionar tipo de solicitud");
      return;
    }

    // Si es visita técnica, normalmente NO pedirías servicios (depende tu lógica).
    // Pero tu pantalla solo muestra checkboxes en COTIZACION, así que validamos solo ahí:
    if (tipo === "COTIZACION") {
      if (servicios.length === 0) {
        alert("Debe seleccionar al menos un servicio");
        return;
      }

      if (nombreProyecto.trim() === "") {
        alert("Debe ingresar el nombre del proyecto");
        return;
      }
    }

    const correo = localStorage.getItem("correo");

    // IMPORTANTE: asegúrate que tu DTO del backend se llame igual.
    // Tu controller: crear(@RequestBody CrearSolicitud dto)
    // Entonces CrearSolicitud debe tener: correoUsuario, tipoSolicitud, nombreProyectoUsuario, servicios
    const payload = {
      correoUsuario: correo,
      tipoSolicitud: tipo,
      nombreProyecto: nombreProyecto.trim(),
      servicios: servicios,
    };

    console.log("TOKEN:", localStorage.getItem("token"));
    console.log("CORREO:", localStorage.getItem("correo"));

    try {
      const res = await api.post("/api/solicitudes", payload);

      // Depende de cómo armes el response:
      // tú dijiste: const idSolicitud = response.data.idSolicitud;
      const idSolicitud = res.data?.idSolicitud ?? res.data?.id ?? null;

      if (!idSolicitud) {
        console.error("Respuesta backend:", res.data);
        alert("No llegó el idSolicitud desde el backend");
        return;
      }

      // Guardar para pantalla 2
      localStorage.setItem("idSolicitud", String(idSolicitud));
      localStorage.setItem("tipoSolicitud", tipo);
      localStorage.setItem("servicios", JSON.stringify(servicios));
      localStorage.setItem("nombreProyecto", nombreProyecto.trim());

      // Navegar a pantalla 2 (formularios)
      navigate("/formularios");
    } catch (error) {
      console.error("Error creando solicitud:", error);

      if (error.response) {
        // si backend devuelve string
        const msg =
          typeof error.response.data === "string"
            ? error.response.data
            : error.response.data?.message || "Error del servidor";
        alert(msg);
      } else {
        alert("Error de conexión con el backend (¿servidor apagado o CORS?)");
      }
    }
  };

  return (
    <div className="page-container">
      <div className="card">
        <button
          type="button"
          className="btn-cerrar"
          onClick={() => navigate("/")}
        >
          X
        </button>

        <div className="logo-container">
          <img src={logo} className="logo-interivalle" alt="Interivalle" />
        </div>

        <h2 className="titulo">Solicitud</h2>
        <p>Seleccione una opción:</p>

        <label>
          <input
            type="radio"
            name="tipo"
            value="COTIZACION_BASE"
            checked={tipo === "COTIZACION_BASE"}
            onChange={() => setTipo("COTIZACION_BASE")}
          />
          Cotización Base
        </label>

        <label style={{ marginLeft: 10 }}>
          <input
            type="radio"
            name="tipo"
            value="VISITA_TECNICA"
            checked={tipo === "VISITA_TECNICA"}
            onChange={() => setTipo("VISITA_TECNICA")}
          />
          Visita Técnica
        </label>

        <hr />

        {tipo === "COTIZACION_BASE" && (
          <div>
            <h3>Seleccione los servicios</h3>

            <label>
              <input
                type="checkbox"
                checked={servicios.includes(1)}
                onChange={() => handleCheck(1)}
              />
              Mano de Obra y Materiales
            </label>
            <br />

            <label>
              <input
                type="checkbox"
                checked={servicios.includes(2)}
                onChange={() => handleCheck(2)}
              />
              Carpintería
            </label>
            <br />

            <label>
              <input
                type="checkbox"
                checked={servicios.includes(3)}
                onChange={() => handleCheck(3)}
              />
              Divisiones en Vidrio
            </label>
            <br />

            <label>
              <input
                type="checkbox"
                checked={servicios.includes(4)}
                onChange={() => handleCheck(4)}
              />
              Mesón Granito
            </label>

            <br />

            <label>
              Nombre del Proyecto:
              <input
                type="text"
                value={nombreProyecto}
                onChange={(e) => setNombreProyecto(e.target.value)}
              />
            </label>

            <br />

            <button className="btn btn-primary" onClick={enviarSolicitud}>
              Continuar
            </button>
          </div>
        )}

        {tipo === "VISITA_TECNICA" && (
           <div>
          <h3>Datos de la visita técnica</h3>

          <label>Fecha: <input type="date" /></label><br />
          <label>Hora: <input type="time" /></label><br />
          <label>Dirección: <input type="text" /></label><br /><br />

          <button className="btn btn-primary">Agendar Visita</button>
        </div>
        )}
      </div>
    </div>
  );
};

export default Solicitud;