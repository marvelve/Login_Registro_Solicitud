import React, { useState } from "react";
import api from "../services/api";

const FormMezon = ({ idSolicitudServicio }) => {

  const [form, setForm] = useState({
    mezonCocina: false,
    mezonBarra: false,
    mezonBano: false
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.checked
    });
  };

  const guardar = async () => {
    try {
      await api.post("/api/solicitudes/mezon", {
        idSolicitudServicio,
        ...form
      });
      alert("Mesón guardado");
    } catch (err) {
      console.error(err);
      alert("Error guardando Mesón");
    }
  };

  return (
    <div>
      <h4>Formulario Mesón</h4>

      <label>
        <input type="checkbox" name="mezonCocina" onChange={handleChange} />
        Mesón Cocina
      </label>

      <label>
        <input type="checkbox" name="mezonBarra" onChange={handleChange} />
        Mesón Barra
      </label>

      <label>
        <input type="checkbox" name="mezonBano" onChange={handleChange} />
        Mesón Baño
      </label>

    </div>
  );
};

export default FormMezon;