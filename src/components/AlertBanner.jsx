import { useState, useEffect } from 'react';
import './AlertBanner.css';

/**
 * Banner de alerta fijo en la parte superior.
 * Muestra el aviso importante sobre que no se recibe dinero.
 * Se puede cerrar con el botón ✕.
 * Al cerrarse, ajusta el padding del body y la posición del navbar.
 */
export default function AlertBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) {
      document.body.style.paddingTop = '0';
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        navbar.style.top = '0';
      }
    } else {
      document.body.style.paddingTop = '48px';
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        navbar.style.top = '48px';
      }
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="alert-banner" role="alert">
      <span className="alert-icon">⚠️</span>
      <span>
        <strong>AVISO IMPORTANTE:</strong> QLQ esta unión NO solicita ni recibe
        dinero en efectivo, transferencias ni criptomonedas. Solo recaudamos
        materia prima e insumos físicos.
      </span>
      <button
        className="alert-close"
        onClick={() => setVisible(false)}
        aria-label="Cerrar aviso"
      >
        ✕
      </button>
    </div>
  );
}
