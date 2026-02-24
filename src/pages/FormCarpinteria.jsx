import React, { useState } from "react";
import api from "../services/api";

const FormCarpinteria = ({ idSolicitudServicio }) => {

  const [form, setForm] = useState({
    medidaAptoInterna: "",
    cantidadCloset: "",
    cantidadPuertas: "",
    cantidadBanos: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const guardar = async () => {
    try {
      await api.post("/api/solicitudes/carpinteria", {
        idSolicitudServicio,
        ...form
      });
      alert("Carpintería guardada");
    } catch (err) {
      console.error(err);
      alert("Error guardando Carpintería");
    }
  };

  return (
    <div>
      <h4>Formulario Carpintería</h4>

      <input type="number" name="medidaAptoInterna" placeholder="Medida" onChange={handleChange} />
      <input type="number" name="cantidadCloset" placeholder="Closets" onChange={handleChange} />
      <input type="number" name="cantidadPuertas" placeholder="Puertas" onChange={handleChange} />
      <input type="number" name="cantidadBanos" placeholder="Baños" onChange={handleChange} />

    </div>
  );
};

export default FormCarpinteria;