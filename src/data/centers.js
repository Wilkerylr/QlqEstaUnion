/**
 * ============================================================
 * DATOS DE CENTROS DE ACOPIO
 * ============================================================
 * EDITAR AQUÍ: Agrega, modifica o elimina centros según los reales.
 * Formato: { zone, location, schedule }
 *   - zone: Zona o ciudad. Se muestra con un badge de color.
 *   - location: Dirección o lugar específico.
 *   - schedule: Horario de atención.
 * ============================================================
 */
const centersData = [
  {
    zone: 'Caracas — Chacao',
    zoneBadge: 'Caracas',
    location: 'Plaza Bolívar de Chacao — Módulo de Atención',
    schedule: 'Lun–Dom 8:00 AM – 6:00 PM',
  },
  {
    zone: 'Caracas — Las Mercedes',
    zoneBadge: 'Caracas',
    location: 'CC San Ignacio, Nivel PB (entrada principal)',
    schedule: 'Lun–Sáb 9:00 AM – 7:00 PM',
  },
  {
    zone: 'Miranda — El Hatillo',
    zoneBadge: 'Miranda',
    location: 'Casco Histórico, Casa de la Cultura',
    schedule: 'Lun–Dom 8:00 AM – 5:00 PM',
  },
  {
    zone: 'Miranda — Los Teques',
    zoneBadge: 'Miranda',
    location: 'Plaza Andrés Eloy Blanco, Palacio Municipal',
    schedule: 'Lun–Vie 8:00 AM – 4:00 PM',
  },
  {
    zone: 'La Guaira — Maiquetía',
    zoneBadge: 'La Guaira',
    location: 'Estadio José María Vargas, entrada lateral',
    schedule: 'Lun–Dom 9:00 AM – 5:00 PM',
  },
];

export default centersData;