import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import logo from "../imagenes/Logo_interivalle.jpg";
import "../styles/Global.css";
import registroSchema from "../validations/registroSchema";
import { registrarUsuario } from "../services/usuarioService";

const Registro = () => {
  const navigate = useNavigate();

  // Envío del formulario
  const handleSubmit = async (values, { resetForm, setFieldError, setSubmitting }) => {
    try {
      await registrarUsuario(values);

      //guardar correo para usarlo en login
      localStorage.setItem("usuarioCorreo", values.correoUsuario);

      alert("Usuario registrado correctamente");
      resetForm();

      // Redirección al Login
      navigate("/login");
    } catch (error) {
      // console.error(error);

      // Si el backend respondió con error
      if (error.response) {
        if (error.response.status === 409) {
          const mensaje =
            typeof error.response.data === "string"
              ? error.response.data
              : error.response.data?.message || "Correo ya registrado";

          setFieldError("correoUsuario", mensaje);
          return;
        }

        const mensajeGeneral =
          typeof error.response.data === "string"
            ? error.response.data
            : error.response.data?.message || "Error del servidor";

        setFieldError("general", mensajeGeneral);
      } else {
        setFieldError("general", "No se pudo conectar con el servidor");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <Formik
        initialValues={{
          nombreUsuario: "",
          correoUsuario: "",
          ciudadUsuario: "",
          celularUsuario: "",
          contrasenaUsuario: "",
        }}
        validationSchema={registroSchema}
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
                <img src={logo} alt="Logo" className="logo-interivalle" />
              </div>

              <h2 className="titulo">Registro de usuarios</h2>

              <Form className="formulario">
                <div className="form-group">
                  <label>Nombre Completo</label>
                  <Field type="text" name="nombreUsuario" />
                  <ErrorMessage name="nombreUsuario" component="div"
                    className="error" style={{ color: "red" }}
                  />
                </div>

                <div className="form-group">
                  <label>Correo</label>
                  <Field type="email" name="correoUsuario" />
                  <ErrorMessage
                    name="correoUsuario"
                    component="div"
                    className="error"
                    style={{ color: "red" }}
                  />
                </div>

                <div className="form-group">
                  <label>Ciudad</label>
                  <Field type="text" name="ciudadUsuario" />
                  <ErrorMessage
                    name="ciudadUsuario"
                    component="div"
                    className="error"
                    style={{ color: "red" }}
                  />
                </div>

                <div className="form-group">
                  <label>Celular</label>
                  <Field type="text" name="celularUsuario" />
                  <ErrorMessage
                    name="celularUsuario"
                    component="div"
                    className="error"
                    style={{ color: "red" }}
                  />
                </div>

                <div className="form-group">
                  <label>Contraseña</label>
                  <Field type="password" name="contrasenaUsuario" />
                  <ErrorMessage
                    name="contrasenaUsuario"
                    component="div"
                    className="error"
                    style={{ color: "red" }}
                  />
                </div>

                {errors.general && (
                  <div className="error" style={{ color: "red", marginTop: 10 }}>
                    {errors.general}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Registrando..." : "Registrar"}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => navigate("/login")}
                >
                  Login
                </button>
              </Form>

              <div className="footer">
                2026 Interivalle. Todos los derechos reservados.
              </div>
            </div>
          </div>
        )}
      </Formik>
    </div>
  );
};

export default Registro;