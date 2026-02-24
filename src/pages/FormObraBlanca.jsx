import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import api from "../services/api";
import { obraBlancaInitialValues, obraBlancaSchema } from "../validations/ObraBlancaSchema";

const FormObraBlanca = forwardRef(({ idSolicitudServicio }, ref) => {
  const formikRef = useRef(null);

  useImperativeHandle(ref, () => ({
    submitForm: async () => {
      if (!formikRef.current) return;
      await formikRef.current.submitForm();

      // Si hay errores, Formik no lanza error solo, por eso validamos:
      const errs = await formikRef.current.validateForm();
      if (Object.keys(errs).length > 0) {
        throw new Error("Formulario Obra Blanca incompleto");
      }
    },
  }));

  const handleSubmit = async (values) => {
    const payload = {
      idSolicitudServicio: Number(idSolicitudServicio),
      medidaAptoInterna: Number(values.medidaAptoInterna),
      cantidadBanos: Number(values.cantidadBanos),
      divisionPared: values.divisionPared === "true",
      tipoCielo: values.tipoCielo,
    };

    await api.post("/api/obrablanca", payload);
  };

  return (
    <Formik
      innerRef={formikRef}
      initialValues={obraBlancaInitialValues}
      validationSchema={obraBlancaSchema}
      onSubmit={handleSubmit}
    >
      {({ values, handleChange }) => (
        <Form>
          <label>Medida Apartamento Interna</label>
          <Field type="number" step="0.01" name="medidaAptoInterna" />
          <ErrorMessage name="medidaAptoInterna" component="div" className="error" />

          <label>Cantidad Baños</label>
          <Field type="number" name="cantidadBanos" />
          <ErrorMessage name="cantidadBanos" component="div" className="error" />

          <label>¿Lleva división pared?</label>
          <select name="divisionPared" value={values.divisionPared} onChange={handleChange}>
            <option value="true">SI</option>
            <option value="false">NO</option>
          </select>
          <ErrorMessage name="divisionPared" component="div" className="error" />

          <label>Tipo de Cielo</label>
          <select name="tipoCielo" value={values.tipoCielo} onChange={handleChange}>
            <option value="ESTUCO">ESTUCO</option>
            <option value="DRYWALL">DRYWALL</option>
          </select>
          <ErrorMessage name="tipoCielo" component="div" className="error" />
        </Form>
      )}
    </Formik>
  );
});

export default FormObraBlanca;