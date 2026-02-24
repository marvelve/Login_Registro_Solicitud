import * as Yup from "yup";

const loginSchema = Yup.object({
  correoUsuario: Yup.string()
    .email("Correo inválido")
    .required("El correo es obligatorio"),

  contrasenaUsuario: Yup.string()
    .required("La contraseña es obligatoria"),
});

export default loginSchema;