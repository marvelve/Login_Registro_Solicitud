import React from "react";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import logo from "../imagenes/Logo_interivalle.jpg";
import "../styles/Global.css";
import loginSchema from "../validations/loginSchema";
import { loginUsuario } from "../services/usuarioService";

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      // loginUsuario devuelve res.data
      const data = await loginUsuario(values);

      // Tu usuarioService.js ya guarda token y correo si existe token
      // Aseguramos que correo quede guardado sí o sí (por consistencia)
      localStorage.setItem("correo", values.correoUsuario);

      // Validación rápida: si no hay token, no seguimos
      const token = localStorage.getItem("token");
      if (!token) {
        setFieldError("general", "No se recibió token. Verifica la respuesta del backend.");
        return;
      }

      // si todo ok, ir a Solicitud
      navigate("/solicitud");
    } catch (error) {
      console.error(error);

      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        setFieldError("general", "Correo o contraseña incorrectos");
      } else {
        setFieldError("general", "Ocurrió un error. Intenta nuevamente.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <Formik
        initialValues={{ correoUsuario: "", contrasenaUsuario: "" }}
        validationSchema={loginSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors }) => (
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

              <h2 className="titulo">Login</h2>

              <Form className="formulario">
                <div className="form-group">
                  <label>Correo</label>
                  <Field type="email" name="correoUsuario" />
                  <ErrorMessage name="correoUsuario" component="div" className="error" style={{ color: "red" }} />
                </div>

                <div className="form-group">
                  <label>Contraseña</label>
                  <Field type="password" name="contrasenaUsuario" />
                  <ErrorMessage name="contrasenaUsuario" component="div" className="error" style={{ color: "red" }} />
                </div>

                {errors.general && <div className="error">{errors.general}</div>}

                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Ingresando..." : "Iniciar Sesión"}
                </button>
              </Form>
            </div>
          </div>
        )}
      </Formik>
    </div>
  );
};

export default Login;