import { useEffect, useState } from 'react';
import './Navbar.css';

/**
 * Barra de navegación sticky con efecto de sombra al hacer scroll.
 * Los enlaces navegan suavemente a cada sección.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 100;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Navegación principal">
      <div className="container">
        <a href="#" className="logo">
          QLQ <span>esta uni</span>ón 🇻🇪
        </a>
        <div className="nav-links">
          <a href="#vision" onClick={(e) => handleNavClick(e, '#vision')}>Visión</a>
          <a href="#insumos" onClick={(e) => handleNavClick(e, '#insumos')}>Insumos</a>
          <a href="#centros" onClick={(e) => handleNavClick(e, '#centros')}>Centros</a>
          <a href="#contacto" onClick={(e) => handleNavClick(e, '#contacto')}>Contacto</a>
        </div>
      </div>
    </nav>
  );
}