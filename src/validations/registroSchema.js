import * as Yup from "yup";

 //validacion con yup
const registroSchema = Yup.object({

  nombreUsuario: Yup.string()
    .matches(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/, "Solo se permiten letras")
    .required("El nombre es obligatorio"),

  correoUsuario: Yup.string()
    .email("Correo no válido")
    .required("El correo es obligatorio"),

  ciudadUsuario: Yup.string()
    .required("La ciudad es obligatoria"),

  celularUsuario: Yup.string()
    .matches(/^[0-9]+$/, "Solo se permiten números")
    .min(6, "Debe tener al menos 6 dígitos")
    .required("El celular es obligatorio"),

  contrasenaUsuario: Yup.string()
    .min(6, "La contraseña debe tener mínimo 6 caracteres")
    .required("La contraseña es obligatoria"),
});

export default registroSchema;
