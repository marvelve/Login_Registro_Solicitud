import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import logo from "../imagenes/Logo_interivalle.jpg";
import "../styles/Global.css";

const Formularios = () => {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const correo = localStorage.getItem("correo");
  const idSolicitud = localStorage.getItem("idSolicitud");

  const [loading, setLoading] = useState(false);

  // ✅ aquí guardaremos el "detalle" (SolicitudServicios) que viene del backend
  // ejemplo esperado:
  // detalles = [
  //   { idSolicitudServicio: 10, servicios: { idServicios: 1, nombreServicio: "..." } },
  //   { idSolicitudServicio: 11, servicios: { idServicios: 2, nombreServicio: "..." } }
  // ]
  const [detalles, setDetalles] = useState([]);

  // =========================
  // Estados de formularios (DTOs)
  // =========================

  // Obra Blanca DTO
  const [obraBlanca, setObraBlanca] = useState({
    medidaAptoInterna: "",
    cantidadBanos: "",
    divisionPared: "",
    tipoCielo: "",
  });

  // Carpintería DTO
  const [carpinteria, setCarpinteria] = useState({
    medidaAptoInterna: "",
    cantidadCloset: "",
    cantidadPuertas: "",
    cantidadBanos: "",
  });

  // Vidrio DTO (ajusta campos a tu VidrioDTO real si ya lo tienes)
  const [vidrio, setVidrio] = useState({
    // ejemplo (cambia esto por tu DTO real)
    // medida: "", tipo: "", cantidad: ""
  });

  // Mezon DTO (ajusta campos a tu MezonDTO real si ya lo tienes)
  const [mezon, setMezon] = useState({
    // ejemplo (cambia esto por tu DTO real)
    // largo: "", ancho: "", material: ""
  });

  // =========================
  // Helpers
  // =========================
  const serviciosIdsSeleccionados = useMemo(() => {
    return detalles
      .map((d) => d?.servicios?.idServicios)
      .filter((x) => Number.isFinite(Number(x)))
      .map(Number);
  }, [detalles]);

  const findIdSolicitudServicio = (idServicio) => {
    const row = detalles.find((d) => Number(d?.servicios?.idServicios) === Number(idServicio));
    return row?.idSolicitudServicio ?? null;
  };

  const isPositiveNumber = (v) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0;
  };

  const isPositiveInt = (v) => {
    const n = Number(v);
    return Number.isInteger(n) && n > 0;
  };

  // =========================
  // Seguridad + cargar solicitud
  // =========================
  useEffect(() => {
    if (!token || !correo) {
      alert("Debe iniciar sesión primero");
      navigate("/login");
      return;
    }
    if (!idSolicitud) {
      alert("No existe idSolicitud. Debe crear la solicitud primero.");
      navigate("/Solicitud");
      return;
    }

    const cargar = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/api/solicitudes/${idSolicitud}`);

        // ✅ Ajusta según tu SolicitudResponse
        // Lo ideal es que tu response traiga algo como:
        // { idSolicitud: ..., solicitudServicios: [...] }
        const data = res.data;

        // intenta con varios nombres comunes:
        const lista =
          data?.solicitudServicios ||
          data?.detalles ||
          data?.serviciosDetalle ||
          data?.items ||
          [];

        if (!Array.isArray(lista) || lista.length === 0) {
          console.warn("Respuesta:", data);
          alert(
            "La solicitud no trae servicios (solicitudServicios). " +
              "Revisa tu SolicitudResponse en backend."
          );
          setDetalles([]);
          return;
        }

        setDetalles(lista);
      } catch (error) {
        console.error(error);
        if (error.response) {
          alert(
            typeof error.response.data === "string"
              ? error.response.data
              : error.response.data?.message || "Error al cargar solicitud"
          );
        } else {
          alert("Error de conexión al cargar solicitud");
        }
      } finally {
        setLoading(false);
      }
    };

    cargar();
  }, [token, correo, idSolicitud, navigate]);

  // =========================
  // Validación
  // =========================
  const validarTodo = () => {
    const errores = [];

    // Servicio 1: Obra Blanca
    if (serviciosIdsSeleccionados.includes(1)) {
      if (!isPositiveNumber(obraBlanca.medidaAptoInterna))
        errores.push("Obra Blanca: medidaAptoInterna debe ser > 0");

      if (!isPositiveInt(obraBlanca.cantidadBanos))
        errores.push("Obra Blanca: cantidadBanos debe ser entero > 0");

      if (!obraBlanca.divisionPared)
        errores.push("Obra Blanca: divisionPared es obligatorio (SI/NO)");

      if (!obraBlanca.tipoCielo)
        errores.push("Obra Blanca: tipoCielo es obligatorio");
    }

    // Servicio 2: Carpintería
    if (serviciosIdsSeleccionados.includes(2)) {
      if (!isPositiveNumber(carpinteria.medidaAptoInterna))
        errores.push("Carpintería: medidaAptoInterna debe ser > 0");

      if (!isPositiveInt(carpinteria.cantidadCloset))
        errores.push("Carpintería: cantidadCloset debe ser entero > 0");

      if (!isPositiveInt(carpinteria.cantidadPuertas))
        errores.push("Carpintería: cantidadPuertas debe ser entero > 0");

      if (!isPositiveInt(carpinteria.cantidadBanos))
        errores.push("Carpintería: cantidadBanos debe ser entero > 0");
    }

    // Servicio 3: Vidrio (cuando tengas VidrioDTO, valida aquí)
    if (serviciosIdsSeleccionados.includes(3)) {
      // errores.push("Vidrio: completa los campos...");
    }

    // Servicio 4: Mezon (cuando tengas MezonDTO, valida aquí)
    if (serviciosIdsSeleccionados.includes(4)) {
      // errores.push("Mezón: completa los campos...");
    }

    return errores;
  };

  // =========================
  // Guardar TODO
  // =========================
  const guardarTodoYEnviar = async () => {
    const errores = validarTodo();
    if (errores.length) {
      alert("Corrige:\n\n- " + errores.join("\n- "));
      return;
    }

    setLoading(true);

    try {
      // ✅ Obra Blanca
      if (serviciosIdsSeleccionados.includes(1)) {
        const idSolicitudServicio = findIdSolicitudServicio(1);
        if (!idSolicitudServicio) throw new Error("No se encontró idSolicitudServicio para Obra Blanca");

        const payload = {
          idSolicitudServicio,
          medidaAptoInterna: Number(obraBlanca.medidaAptoInterna),
          cantidadBanos: Number(obraBlanca.cantidadBanos),
          divisionPared: obraBlanca.divisionPared,
          tipoCielo: obraBlanca.tipoCielo,
        };

        await api.post("/api/solicitudes/obra-blanca", payload);
      }

      // ✅ Carpintería
      if (serviciosIdsSeleccionados.includes(2)) {
        const idSolicitudServicio = findIdSolicitudServicio(2);
        if (!idSolicitudServicio) throw new Error("No se encontró idSolicitudServicio para Carpintería");

        const payload = {
          idSolicitudServicio,
          medidaAptoInterna: Number(carpinteria.medidaAptoInterna),
          cantidadCloset: Number(carpinteria.cantidadCloset),
          cantidadPuertas: Number(carpinteria.cantidadPuertas),
          cantidadBanos: Number(carpinteria.cantidadBanos),
        };

        await api.post("/api/solicitudes/carpinteria", payload);
      }

      // ✅ Vidrio (cuando tengas VidrioDTO, arma su payload aquí)
      if (serviciosIdsSeleccionados.includes(3)) {
        const idSolicitudServicio = findIdSolicitudServicio(3);
        if (!idSolicitudServicio) throw new Error("No se encontró idSolicitudServicio para Vidrio");

        const payload = {
          idSolicitudServicio,
          ...vidrio,
        };

        await api.post("/api/solicitudes/vidrio", payload);
      }

      // ✅ Mezon (cuando tengas MezonDTO, arma su payload aquí)
      if (serviciosIdsSeleccionados.includes(4)) {
        const idSolicitudServicio = findIdSolicitudServicio(4);
        if (!idSolicitudServicio) throw new Error("No se encontró idSolicitudServicio para Mezón");

        const payload = {
          idSolicitudServicio,
          ...mezon,
        };

        await api.post("/api/solicitudes/mezon", payload);
      }

      // ✅ Enviar solicitud
      await api.patch(`/api/solicitudes/${idSolicitud}/enviar`);

      alert("✅ Solicitud enviada correctamente");
      // Limpia si quieres:
      // localStorage.removeItem("idSolicitud");
      navigate("/");

    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(
          typeof error.response.data === "string"
            ? error.response.data
            : error.response.data?.message || "Error del servidor"
        );
      } else {
        alert(error.message || "Error de conexión");
      }
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // UI
  // =========================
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

        <p>Solicitud #{idSolicitud}</p>

        {loading && <p>Cargando...</p>}

        {!loading && detalles.length === 0 && (
          <p style={{ color: "red" }}>
            No hay servicios asociados a esta solicitud.
          </p>
        )}

        {/* ===================== OBRA BLANCA (idServicio = 1) ===================== */}
        {serviciosIdsSeleccionados.includes(1) && (
          <>
            <hr />
            <h3>Obra Blanca</h3>

            <div className="form-group">
              <label>Medida Apto Interna</label>
              <input
                type="number"
                value={obraBlanca.medidaAptoInterna}
                onChange={(e) => setObraBlanca({ ...obraBlanca, medidaAptoInterna: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Cantidad Baños</label>
              <input
                type="number"
                value={obraBlanca.cantidadBanos}
                onChange={(e) => setObraBlanca({ ...obraBlanca, cantidadBanos: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>División Pared</label>
              <select
                value={obraBlanca.divisionPared}
                onChange={(e) => setObraBlanca({ ...obraBlanca, divisionPared: e.target.value })}
              >
                <option value="">Seleccione</option>
                <option value="SI">SI</option>
                <option value="NO">NO</option>
              </select>
            </div>

            <div className="form-group">
              <label>Tipo Cielo</label>
              <select
                value={obraBlanca.tipoCielo}
                onChange={(e) => setObraBlanca({ ...obraBlanca, tipoCielo: e.target.value })}
              >
                <option value="">Seleccione</option>
                <option value="DRYWALL">DRYWALL</option>
                <option value="PVC">PVC</option>
                <option value="YESO">YESO</option>
              </select>
            </div>
          </>
        )}

        {/* ===================== CARPINTERÍA (idServicio = 2) ===================== */}
        {serviciosIdsSeleccionados.includes(2) && (
          <>
            <hr />
            <h3>Carpintería</h3>

            <div className="form-group">
              <label>Medida Apto Interna</label>
              <input
                type="number"
                value={carpinteria.medidaAptoInterna}
                onChange={(e) => setCarpinteria({ ...carpinteria, medidaAptoInterna: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Cantidad Closet</label>
              <input
                type="number"
                value={carpinteria.cantidadCloset}
                onChange={(e) => setCarpinteria({ ...carpinteria, cantidadCloset: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Cantidad Puertas</label>
              <input
                type="number"
                value={carpinteria.cantidadPuertas}
                onChange={(e) => setCarpinteria({ ...carpinteria, cantidadPuertas: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Cantidad Baños</label>
              <input
                type="number"
                value={carpinteria.cantidadBanos}
                onChange={(e) => setCarpinteria({ ...carpinteria, cantidadBanos: e.target.value })}
              />
            </div>
          </>
        )}

        {/* ===================== VIDRIO (idServicio = 3) ===================== */}
        {serviciosIdsSeleccionados.includes(3) && (
          <>
            <hr />
            <h3>Divisiones en Vidrio</h3>
            <p style={{ color: "#666" }}>
              (Aquí va el formulario cuando pegues tu VidrioDTO)
            </p>
          </>
        )}

        {/* ===================== MEZÓN (idServicio = 4) ===================== */}
        {serviciosIdsSeleccionados.includes(4) && (
          <>
            <hr />
            <h3>Mezón Granito</h3>
            <p style={{ color: "#666" }}>
              (Aquí va el formulario cuando pegues tu MezonDTO)
            </p>
          </>
        )}

        <hr />

        <button
          className="btn btn-primary"
          onClick={guardarTodoYEnviar}
          disabled={loading || detalles.length === 0}
        >
          {loading ? "Guardando..." : "Guardar todo y Enviar"}
        </button>

      </div>
    </div>
  );
};

export default Formularios;