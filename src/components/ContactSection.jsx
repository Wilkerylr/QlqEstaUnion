import contactsData from '../data/contacts';
import './ContactSection.css';

/**
 * Sección de Contacto con tarjetas de WhatsApp.
 * Los datos vienen de src/data/contacts.js — edita allí los números.
 */
export default function ContactSection() {
  return (
    <section id="contacto" className="bg-alt">
      <div className="container">
        <div className="text-center">
          <span className="section-label">Comunícate con nosotros</span>
          <h2 className="section-title">Contacto Directo</h2>
          <p className="section-desc center">
            Selecciona la opción que corresponda y serás redirigido a nuestro
            WhatsApp con el contacto adecuado.
          </p>
        </div>

        <div className="contact-grid">
          {contactsData.map((contact) => (
            <div className="contact-card" key={contact.title}>
              <div className="contact-icon">{contact.icon}</div>
              <h3>{contact.title}</h3>
              <p>{contact.description}</p>
              <a
                href={contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                {contact.buttonText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}