// Datos editables del sitio. Reemplaza teléfonos, cifras y textos con los reales de la empresa.
export const CONTACT = {
  phone: '+51 999 999 999',
  whatsapp: '51999999999',
  email: 'ventas@corporaciondelvis.com',
  address: 'Lima, Perú',
  hours: 'Lun – Sáb · 7:00 a 19:00 · Operación 24/7',
}

export const NAV = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'flota', label: 'Flota' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'proceso', label: 'Cómo trabajamos' },
  { id: 'cobertura', label: 'Cobertura' },
  { id: 'contacto', label: 'Contacto' },
]

export const STATS = [
  { value: 15, suffix: '+', label: 'Años de experiencia' },
  { value: 120, suffix: '+', label: 'Unidades en flota' },
  { value: 3, suffix: 'M+', label: 'Pasajeros trasladados' },
  { value: 99, suffix: '%', label: 'Puntualidad en rutas' },
]

export const SERVICES = [
  {
    icon: 'Building2',
    title: 'Personal corporativo',
    text: 'Rutas fijas casa–oficina con paraderos optimizados, horarios puntuales y unidades confortables.',
  },
  {
    icon: 'Mountain',
    title: 'Transporte minero',
    text: 'Unidades 4x4 y buses preparados para altura, conductores con experiencia en vías de montaña.',
  },
  {
    icon: 'Factory',
    title: 'Industrial por turnos',
    text: 'Cobertura de turnos rotativos 24/7 para plantas, almacenes y parques industriales.',
  },
  {
    icon: 'Plane',
    title: 'Traslados aeropuerto',
    text: 'Recojo y traslado de ejecutivos y delegaciones con seguimiento de vuelos en tiempo real.',
  },
  {
    icon: 'PartyPopper',
    title: 'Eventos y turismo',
    text: 'Movilidad para congresos, team buildings, viajes corporativos y excursiones.',
  },
  {
    icon: 'Route',
    title: 'Rutas a medida',
    text: 'Diseñamos la ruta según la ubicación de tu personal y la reajustamos cuando tu operación crece.',
  },
]

export const FLEET = [
  {
    key: 'bus',
    name: 'Bus Ejecutivo',
    seats: 50,
    kind: 'bus',
    features: ['Aire acondicionado', 'Asientos reclinables', 'Cinturón en cada asiento', 'Cámaras internas'],
    use: 'Rutas de alta demanda y viajes interprovinciales.',
  },
  {
    key: 'minibus',
    name: 'Minibús',
    seats: 30,
    kind: 'minibus',
    features: ['Ideal para turnos', 'Ingreso a zonas urbanas', 'GPS + botón de pánico', 'Wi-Fi a bordo'],
    use: 'Rutas urbanas y plantas industriales.',
  },
  {
    key: 'van',
    name: 'Van / Sprinter',
    seats: 15,
    kind: 'van',
    features: ['Ágil en ciudad', 'Traslados ejecutivos', 'Puertos USB', 'Climatizada'],
    use: 'Grupos pequeños, aeropuerto y gerencias.',
  },
  {
    key: 'pickup',
    name: 'Camioneta 4x4',
    seats: 4,
    kind: 'pickup',
    features: ['Doble cabina 4x4', 'Equipada para mina', 'Circulina y pértiga', 'Kit de emergencia'],
    use: 'Operaciones mineras y supervisión de campo.',
  },
]

export const SAFETY = [
  { icon: 'Satellite', title: 'Monitoreo GPS 24/7', text: 'Central de monitoreo que sigue cada unidad en tiempo real.' },
  { icon: 'Gauge', title: 'Control de velocidad', text: 'Alertas automáticas por exceso de velocidad y desvío de ruta.' },
  { icon: 'BadgeCheck', title: 'Conductores certificados', text: 'Licencias vigentes, capacitación continua y evaluaciones psicológicas.' },
  { icon: 'Wrench', title: 'Mantenimiento preventivo', text: 'Revisiones técnicas programadas y unidades de respaldo disponibles.' },
  { icon: 'ShieldCheck', title: 'Seguros vigentes', text: 'SOAT y pólizas de accidentes personales para cada pasajero.' },
  { icon: 'Moon', title: 'Control de fatiga', text: 'Gestión de horas de manejo y descanso según normativa.' },
]

export const STEPS = [
  { n: '01', title: 'Nos cuentas tu necesidad', text: 'Número de colaboradores, horarios, sedes y tipo de operación.' },
  { n: '02', title: 'Diseñamos la ruta', text: 'Georreferenciamos a tu personal y proponemos paraderos y tiempos.' },
  { n: '03', title: 'Asignamos flota y equipo', text: 'Unidades adecuadas, conductores titulares y un supervisor dedicado.' },
  { n: '04', title: 'Operamos y reportamos', text: 'Reportes de asistencia, puntualidad e incidencias cada mes.' },
]

export const SECTORS = [
  'Minería', 'Agroindustria', 'Retail', 'Manufactura', 'Construcción', 'Energía',
  'Logística', 'Salud', 'Banca', 'Call centers', 'Educación', 'Hidrocarburos',
]

export const CITIES = [
  { name: 'Lima', x: 30, y: 58 },
  { name: 'Trujillo', x: 18, y: 36 },
  { name: 'Chiclayo', x: 12, y: 28 },
  { name: 'Piura', x: 8, y: 18 },
  { name: 'Áncash', x: 24, y: 46 },
  { name: 'Ica', x: 36, y: 70 },
  { name: 'Arequipa', x: 58, y: 84 },
  { name: 'Cusco', x: 62, y: 66 },
  { name: 'Junín', x: 40, y: 54 },
  { name: 'Cajamarca', x: 20, y: 30 },
]
