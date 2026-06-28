import './VisionSection.css';

/**
 * Sección de Visión y Logística.
 * Incluye la meta destacada (10.000 comidas) y los 3 pilares.
 */
const pillars = [
  {
    icon: '♻️',
    title: 'Cero Desperdicio',
    description:
      'Clasificación por tiempo de vida útil para aprovechar cada insumo al máximo y minimizar pérdidas.',
  },
  {
    icon: '🧼',
    title: 'Control de Contaminación',
    description:
      'Protocolos estrictos de manipulación y transporte para garantizar alimentos seguros y aptos para el consumo.',
  },
  {
    icon: '🌱',
    title: 'Sostenibilidad',
    description:
      'Planificación de menús masivos para mantener el suministro de forma indefinida y no depender de donaciones puntuales.',
  },
];

export default function VisionSection() {
  return (
    <section id="vision">
      <div className="container">
        <div className="text-center">
          <span className="section-label">Nuestra Misión</span>
          <h2 className="section-title">La Visión y Logística</h2>
          <p className="section-desc center">
            La comida rápida y las donaciones improvisadas resuelven un día,
            pero se dañan al siguiente. Centralizamos y protegemos los insumos
            para evitar que se pierdan o contaminen, abasteciendo de forma
            continua a Hospitales, Centros de Refugiados y Cocinas Comunitarias.
          </p>
        </div>

        {/* Meta destacada */}
        <div className="meta-block">
          <div className="meta-number">
            10.000 <span>comidas</span>
          </div>
          <p>
            <strong>Nuestra meta:</strong> 10.000 comidas garantizadas, seguras
            y sostenibles.
          </p>
        </div>

        {/* 3 Pilares */}
        <div className="pillars-grid">
          {pillars.map((pillar) => (
            <div className="pillar-card" key={pillar.title}>
              <div className="pillar-icon">{pillar.icon}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}