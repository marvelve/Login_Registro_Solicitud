import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CotizacionPdf = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state?.pdfUrl) navigate("/formularios");
  }, [state, navigate]);

  if (!state?.pdfUrl) return null;

  return (
    <div style={{ height: "100vh" }}>
      <h2>Cotización en PDF</h2>
      <iframe
        title="Cotizacion PDF"
        src={state.pdfUrl}
        style={{ width: "100%", height: "90vh", border: "none" }}
      />
    </div>
  );
};

export default CotizacionPdf;