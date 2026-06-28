import centersData from '../data/centers';
import './CentersSection.css';

/**
 * Sección de Centros de Acopio con tabla responsiva.
 * Los datos vienen de src/data/centers.js — edita allí las filas.
 */
export default function CentersSection() {
  return (
    <section id="centros">
      <div className="container">
        <div className="text-center">
          <span className="section-label">¿Dónde llevar la ayuda?</span>
          <h2 className="section-title">Centros de Acopio</h2>
          <p className="section-desc center">
            Acércate a cualquiera de nuestros puntos de recolección en el
            horario indicado. Recibimos todos los insumos de la lista anterior.
          </p>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Zona</th>
                <th>Lugar Específico</th>
                <th>Horario</th>
              </tr>
            </thead>
            <tbody>
              {centersData.map((center, index) => (
                <tr key={index}>
                  <td>
                    <span className="table-badge">{center.zoneBadge}</span>{' '}
                    {center.zone.replace(`${center.zoneBadge} — `, '')}
                  </td>
                  <td>{center.location}</td>
                  <td>{center.schedule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="centers-note">
          ⚠️ Los centros y horarios pueden cambiar. Verifica en nuestras redes
          antes de trasladarte.
        </p>
      </div>
    </section>
  );
}