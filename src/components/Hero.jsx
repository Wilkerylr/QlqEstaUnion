import './Hero.css';

/**
 * Hero Section: título impactante, subtítulo y dos botones CTA.
 */
export default function Hero() {
  const handleClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">🇻🇪 Emergencia Venezuela</div>
          <h1>
            QLQ esta unión <span className="emoji-flag">🇻🇪</span>
          </h1>
          <p className="subtitle">
            Tras el temblor, la ayuda no puede ser de un solo día. No estamos
            pidiendo dinero; estamos organizando la fuerza de todos para
            asegurar, preservar y distribuir materia prima a quienes más lo
            necesitan.
          </p>
          <div className="hero-actions">
            <a
              href="#centros"
              className="btn btn-primary"
              onClick={(e) => handleClick(e, '#centros')}
            >
              📍 Ver Centros de Acopio
            </a>
            <a
              href="#contacto"
              className="btn btn-secondary"
              onClick={(e) => handleClick(e, '#contacto')}
            >
              📱 Contactar Equipo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}