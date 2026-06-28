import './Footer.css';

/**
 * Footer con mensaje institucional.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          <strong>QLQ esta unión 🇻🇪</strong> &mdash; Emergencia Venezuela. No
          solicitamos ni recibimos dinero. Solo materia prima e insumos físicos.
        </p>
        <p className="footer-small">
          Hecho con ❤️ por la comunidad. &copy; 2026
        </p>
      </div>
    </footer>
  );
}