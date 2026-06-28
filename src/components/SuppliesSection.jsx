import { useState } from 'react';
import suppliesData from '../data/supplies';
import './SuppliesSection.css';

/**
 * Sección de Insumos Requeridos con sistema de pestañas.
 * Los datos vienen de src/data/supplies.js — edita allí los items.
 */
export default function SuppliesSection() {
  const [activeTab, setActiveTab] = useState(suppliesData[0].id);

  return (
    <section id="insumos" className="bg-alt">
      <div className="container">
        <div className="text-center">
          <span className="section-label">¿Qué necesitamos?</span>
          <h2 className="section-title">Insumos Requeridos</h2>
          <p className="section-desc center">
            Todos los insumos son recibidos físicamente en nuestros centros de
            acopio. No aceptamos dinero. Aquí lo que más necesitamos:
          </p>
        </div>

        <div className="tabs-container">
          {/* Navegación de pestañas */}
          <div className="tabs-nav" role="tablist">
            {suppliesData.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Paneles */}
          {suppliesData.map((tab) => (
            <div
              key={tab.id}
              className={`tab-panel${activeTab === tab.id ? ' active' : ''}`}
              role="tabpanel"
            >
              <div className="supplies-list">
                {tab.items.map((item) => (
                  <div className="supply-item" key={item.name}>
                    <span className="supply-icon">{item.icon}</span>
                    {item.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}