import React, { useState } from "react";
import api from "../services/api";

const FormVidrio = ({ idSolicitudServicio }) => {

  const [form, setForm] = useState({
    cantidadBanos: "",
    color: "",
    apertura: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const guardar = async () => {
    try {
      await api.post("/api/solicitudes/vidrio", {
        idSolicitudServicio,
        ...form
      });
      alert("Vidrio guardado");
    } catch (err) {
      console.error(err);
      alert("Error guardando Vidrio");
    }
  };

  return (
    <div>
      <h4>Formulario Vidrio</h4>

      <input type="number" name="cantidadBanos" placeholder="Cantidad Baños" onChange={handleChange} />
      <input type="text" name="color" placeholder="Color" onChange={handleChange} />
      <input type="text" name="apertura" placeholder="Apertura" onChange={handleChange} />

    </div>
  );
};

export default FormVidrio;