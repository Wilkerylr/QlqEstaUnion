/**
 * ============================================================
 * DATOS DE INSUMOS REQUERIDOS
 * Edita los items dentro de cada categoría según necesidad
 * ============================================================
 */
const suppliesData = [
  {
    id: 'tab1',
    label: '🍚 No Perecederos',
    items: [
      { icon: '🍚', name: 'Arroz' },
      { icon: '🫘', name: 'Granos (caraotas, lentejas)' },
      { icon: '🍝', name: 'Pasta' },
      { icon: '🌽', name: 'Harina de maíz' },
      { icon: '🫒', name: 'Aceite vegetal' },
      { icon: '🥫', name: 'Enlatados (atún, sardinas, verduras)' },
    ],
  },
  {
    id: 'tab2',
    label: '🥩 Proteínas y Frescos',
    items: [
      { icon: '🍗', name: 'Pollo' },
      { icon: '🥩', name: 'Carne de res' },
      { icon: '🥔', name: 'Papas' },
      { icon: '🥕', name: 'Zanahorias' },
      { icon: '🎃', name: 'Ahuyama' },
      { icon: '🧅', name: 'Cebolla y ajo' },
    ],
  },
  {
    id: 'tab3',
    label: '📦 Empaque',
    items: [
      { icon: '🧊', name: 'Envases térmicos' },
      { icon: '🥄', name: 'Cubiertos desechables' },
      { icon: '🫙', name: 'Film plástico' },
      { icon: '🛍️', name: 'Bolsas (plástico y papel)' },
      { icon: '📋', name: 'Bandejas para empaque' },
      { icon: '🧻', name: 'Servilletas y papel absorbente' },
    ],
  },
  {
    id: 'tab4',
    label: '🧴 Higiene y Seguridad',
    items: [
      { icon: '😷', name: 'Tapabocas' },
      { icon: '🧤', name: 'Guantes de nitrilo' },
      { icon: '🧼', name: 'Jabón (líquido y en barra)' },
      { icon: '🧴', name: 'Cloro y desinfectantes' },
      { icon: '🧽', name: 'Esponjas y estropajos' },
      { icon: '🧹', name: 'Bolsas de basura industrial' },
    ],
  },
];

export default suppliesData;