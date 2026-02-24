import * as Yup from "yup";

// Valores iniciales del formulario
export const obraBlancaInitialValues = {
  idSolicitudServicio: "",
  medidaAptoInterna: "",
  cantidadBanos: "",
  divisionPared: "SI",     // "true" o "false" (string) -> luego se convierte a boolean
  tipoCielo: "ESTUCO",   // valor inicial por defecto
};

// Validación Yup
export const obraBlancaSchema = Yup.object({
  idSolicitudServicio: Yup.number()
    .typeError("Debe ser un número")
    .required("Campo obligatorio"),

  medidaAptoInterna: Yup.number()
    .typeError("Debe ser un número")
    .positive("Debe ser positivo")
    .required("Campo obligatorio"),

  cantidadBanos: Yup.number()
    .typeError("Debe ser un número")
    .min(0, "No puede ser negativo")
    .required("Campo obligatorio"),

  divisionPared: Yup.string()
    .oneOf(["true", "false"], "Seleccione SI o NO")
    .required("Seleccione una opción"),

  tipoCielo: Yup.string()
    .oneOf(["ESTUCO", "DRYWALL"], "Seleccione un tipo válido")
    .required("Seleccione un tipo de cielo"),
});