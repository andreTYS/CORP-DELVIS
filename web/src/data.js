// Datos editables del sitio. Reemplaza teléfonos, cifras y textos con los reales de la empresa.
export const CONTACT = {
  phone: '+51 987 613 824',
  whatsapp: '51987613824',
  email: 'administracion@corporaciondelvis.com',
  address: 'Moquegua, Perú',
  hours: 'Lun – Sáb · 7:00 a 19:00 · Operación 24/7',
}

export const NAV = [
  { id: 'destinos', label: 'Destinos' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'reservar', label: 'Reservar' },
  { id: 'flota', label: 'Flota' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'contacto', label: 'Contacto' },
]

export const STATS = [
  { value: 15, suffix: '+', label: 'Años de experiencia', icon: 'medal' },
  { value: 120, suffix: '+', label: 'Unidades en flota', icon: 'bus' },
  { value: 3, suffix: 'M+', label: 'Pasajeros trasladados', icon: 'worker' },
  { value: 99, suffix: '%', label: 'Puntualidad en rutas', icon: 'alarm' },
]

export const SERVICES = [
  {
    icon: 'Building2',
    img: 'img/servicio-corporativo.jpg', scene: 'ciudad', vehicle: 'minibus',
    title: 'Personal corporativo',
    text: 'Rutas fijas casa–oficina con paraderos optimizados, horarios puntuales y unidades confortables.',
  },
  {
    icon: 'Mountain',
    img: 'img/servicio-minero.jpg', scene: 'mina', vehicle: 'pickup',
    title: 'Transporte minero',
    text: 'Unidades 4x4 y buses preparados para altura, conductores con experiencia en vías de montaña.',
  },
  {
    icon: 'Factory',
    img: 'img/servicio-industrial.jpg', scene: 'base', vehicle: 'bus',
    title: 'Industrial por turnos',
    text: 'Cobertura de turnos rotativos 24/7 para plantas, almacenes y parques industriales.',
  },
  {
    icon: 'Plane',
    img: 'img/servicio-aeropuerto.jpg', scene: 'ciudad', vehicle: 'van',
    title: 'Traslados aeropuerto',
    text: 'Recojo y traslado de ejecutivos y delegaciones con seguimiento de vuelos en tiempo real.',
  },
  {
    icon: 'PartyPopper',
    img: 'img/servicio-eventos.jpg', scene: 'costa', vehicle: 'bus',
    title: 'Eventos y turismo',
    text: 'Movilidad para congresos, team buildings, viajes corporativos y excursiones.',
  },
  {
    icon: 'Route',
    img: 'img/servicio-rutas.jpg', scene: 'costa', vehicle: 'van',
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
    specs: { Capacidad: 100, Confort: 95, 'Todo terreno': 45 },
  },
  {
    key: 'minibus',
    name: 'Minibús',
    seats: 30,
    kind: 'minibus',
    features: ['Ideal para turnos', 'Ingreso a zonas urbanas', 'GPS + botón de pánico', 'Wi-Fi a bordo'],
    use: 'Rutas urbanas y plantas industriales.',
    specs: { Capacidad: 60, Confort: 80, 'Todo terreno': 55 },
  },
  {
    key: 'van',
    name: 'Van / Sprinter',
    seats: 15,
    kind: 'van',
    features: ['Ágil en ciudad', 'Traslados ejecutivos', 'Puertos USB', 'Climatizada'],
    use: 'Grupos pequeños, aeropuerto y gerencias.',
    specs: { Capacidad: 30, Confort: 90, 'Todo terreno': 50 },
  },
  {
    key: 'pickup',
    name: 'Camioneta 4x4',
    seats: 4,
    kind: 'pickup',
    features: ['Doble cabina 4x4', 'Equipada para mina', 'Circulina y pértiga', 'Kit de emergencia'],
    use: 'Operaciones mineras y supervisión de campo.',
    specs: { Capacidad: 10, Confort: 70, 'Todo terreno': 100 },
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
  { n: '01', icon: 'clipboard', title: 'Nos cuentas tu necesidad', text: 'Número de colaboradores, horarios, sedes y tipo de operación.' },
  { n: '02', icon: 'map', title: 'Diseñamos la ruta', text: 'Georreferenciamos a tu personal y proponemos paraderos y tiempos.' },
  { n: '03', icon: 'bus', title: 'Asignamos flota y equipo', text: 'Unidades adecuadas, conductores titulares y un supervisor dedicado.' },
  { n: '04', icon: 'chart', title: 'Operamos y reportamos', text: 'Reportes de asistencia, puntualidad e incidencias cada mes.' },
]

export const SECTORS = [
  'Minería', 'Agroindustria', 'Retail', 'Manufactura', 'Construcción', 'Energía',
  'Logística', 'Salud', 'Banca', 'Call centers', 'Educación', 'Hidrocarburos',
]

// Mapa regional (coordenadas relativas en %). Base de operaciones: Moquegua.
export const CITIES = [
  { name: 'Moquegua', x: 50, y: 60, hq: true },
  { name: 'Cuajone', x: 64, y: 47 },
  { name: 'Quellaveco', x: 72, y: 55 },
  { name: 'Toquepala', x: 63, y: 72 },
  { name: 'Ilo', x: 28, y: 80 },
  { name: 'Tacna', x: 72, y: 88 },
  { name: 'Arequipa', x: 32, y: 30 },
  { name: 'Puno', x: 82, y: 26 },
  { name: 'Cusco', x: 66, y: 9 },
  { name: 'Lima', x: 10, y: 8 },
]

// Slider principal. Coloca las fotos reales en web/public/img/ con estos nombres.
export const SLIDES = [
  {
    img: 'img/hero-1.jpg',
    scene: 'costa',
    vehicle: 'bus',
    tag: 'Transporte de personal',
    title: ['Movemos a tu equipo', 'con seguridad y puntualidad'],
    text: 'Rutas corporativas diseñadas a la medida, flota moderna y monitoreo GPS las 24 horas.',
  },
  {
    img: 'img/hero-2.jpg',
    scene: 'mina',
    vehicle: 'pickup',
    tag: 'Operaciones mineras',
    title: ['Experiencia en altura', 'y vías de montaña'],
    text: 'Camionetas 4x4 y buses equipados para mina, con conductores capacitados para cada operación.',
  },
  {
    img: 'img/hero-3.jpg',
    scene: 'ciudad',
    vehicle: 'minibus',
    tag: 'Turnos 24/7',
    title: ['Tu operación no se detiene,', 'nosotros tampoco'],
    text: 'Cobertura de turnos rotativos día y noche para plantas, almacenes y centros de distribución.',
  },
]

// Ejemplos: reemplazar por testimonios reales de clientes.
export const TESTIMONIALS = [
  { quote: 'Desde que trabajamos con Delvis la puntualidad de ingreso de nuestro personal mejoró notablemente. El reporte mensual nos da control total.', role: 'Jefe de Recursos Humanos', company: 'Empresa del sector retail' },
  { quote: 'Sus conductores conocen las vías de montaña y las unidades llegan en óptimas condiciones. Para nosotros la seguridad es lo primero.', role: 'Superintendente de Operaciones', company: 'Empresa minera' },
  { quote: 'Cubren nuestros tres turnos sin fallar. Cuando hubo un imprevisto, enviaron una unidad de respaldo en minutos.', role: 'Gerente de Planta', company: 'Empresa de manufactura' },
]

export const SOCIAL = [
  { name: 'Facebook', href: '#' },
  { name: 'Instagram', href: '#' },
  { name: 'TikTok', href: '#' },
  { name: 'LinkedIn', href: '#' },
]

// Confirmar con la empresa antes de publicar.
export const COMPLIANCE = ['MTC', 'SUTRAN', 'SOAT', 'SCTR']

// Fotos de Wikimedia Commons (licencias libres). Mantener estos créditos mientras se usen.
export const PHOTO_CREDITS = [
  { file: 'hero-1.jpg', title: 'Pan-American Highway (Peru)', author: 'PsamatheM', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:14-Pan-American_Highway_(Peru)-nX-10.jpg' },
  { file: 'hero-2.jpg, servicio-eventos.jpg', title: 'View of road over the Altiplano in Peru', author: 'Jimmy Harris', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:View_of_road_over_the_Altiplano_in_Peru.jpg' },
  { file: 'hero-3.jpg, servicio-aeropuerto.jpg', title: 'Miraflores - Lima, Peru at Night', author: 'geezaweezer', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Miraflores_-_Lima,_Peru_at_Night.jpg' },
  { file: 'nosotros.jpg', title: 'Carretera Central', author: 'Juan Lozada', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Carretera_Central_-_panoramio.jpg' },
  { file: 'servicio-corporativo.jpg', title: 'Bus interior seats', author: 'YauoKami Hogerw 332', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:HK_YLD_TMD_Bus_B2_interior_seats_January_2025_R12S_01.jpg' },
  { file: 'servicio-minero.jpg', title: 'Mina Cerro de Pasco', author: 'HighVoltage 5576', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Mina_Cerro_de_Pasco1.jpg' },
  { file: 'servicio-industrial.jpg', title: 'Big truck looks small in an open pit mine', author: 'Rob and Stephanie Levy', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Big_truck_looks_small_in_an_open_pit_mine.jpg' },
  { file: 'servicio-rutas.jpg', title: 'Pan-American Highway (Peru)', author: 'PsamatheM', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:14-Pan-American_Highway_(Peru)-nX-11.jpg' },
  { file: 'flota/van.webp', title: 'Bus Mercedes-Benz Sprinter z boku (recortada, sin textos)', author: 'Lukas 3z', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Bus_Mercedes-Benz_Sprinter_z_boku.jpg' },
  { file: 'flota/bus.webp', title: 'Irizar i4 - Transexpo 2011 (recortada)', author: 'Lukas 3z', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Irizar_i4_-_Transexpo_2011_(1).jpg' },
  { file: 'flota/minibus.webp', title: '2016 Mercedes-Benz Sprinter Super High Minibus (recortada)', author: 'Ethan Llamas', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:2016_Mercedes-Benz_Sprinter_Super_High_Minibus,_front_right.jpg' },
  { file: 'flota/pickup.webp', title: '2021 Toyota Hilux Revo Z-Edition (recortada y reflejada)', author: 'Chanokchon', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:2021_Toyota_Hilux_Revo_Z-Edition_Double-Cab_2.4_Mid.jpg' },
]

// Destinos frecuentes (distancias y tiempos aproximados desde Moquegua).
export const DESTINATIONS = [
  { name: 'Mina Cuajone', region: 'Torata, Moquegua', km: 35, time: '1 h', tag: 'Minería', img: 'img/servicio-minero.jpg', servicio: 'Minero' },
  { name: 'Mina Quellaveco', region: 'Moquegua', km: 40, time: '1 h', tag: 'Minería', img: 'img/hero-2.jpg', servicio: 'Minero' },
  { name: 'Moquegua – Samegua', region: 'Rutas urbanas', km: 8, time: '20 min', tag: 'Corporativo', img: 'img/nosotros.jpg', servicio: 'Personal corporativo' },
  { name: 'Ilo – Puerto y fundición', region: 'Costa de Moquegua', km: 95, time: '1 h 20', tag: 'Industrial', img: 'img/servicio-rutas.jpg', servicio: 'Turnos industriales' },
  { name: 'Mina Toquepala', region: 'Ilabaya, Tacna', km: 120, time: '2 h 30', tag: 'Minería', img: 'img/servicio-industrial.jpg', servicio: 'Minero' },
  { name: 'Aeropuerto de Tacna', region: 'Tacna', km: 160, time: '2 h 15', tag: 'Aeropuerto', img: 'img/hero-3.jpg', servicio: 'Aeropuerto' },
  { name: 'Arequipa', region: 'Sur', km: 230, time: '3 h 30', tag: 'Corporativo', img: 'img/hero-1.jpg', servicio: 'Personal corporativo' },
  { name: 'Puno', region: 'Altiplano', km: 270, time: '5 h', tag: 'Evento / viaje', img: 'img/servicio-eventos.jpg', servicio: 'Evento / viaje' },
]

export const SERVICE_TYPES = [
  { key: 'Personal corporativo', icon: 'Building2', text: 'Rutas casa–oficina' },
  { key: 'Minero', icon: 'Mountain', text: 'Operaciones en altura' },
  { key: 'Turnos industriales', icon: 'Factory', text: 'Turnos rotativos 24/7' },
  { key: 'Aeropuerto', icon: 'Plane', text: 'Traslados y recojos' },
  { key: 'Evento / viaje', icon: 'PartyPopper', text: 'Congresos y excursiones' },
]
