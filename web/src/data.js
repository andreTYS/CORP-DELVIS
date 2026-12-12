// Datos editables del sitio. Reemplaza teléfonos, cifras y textos con los reales de la empresa.
export const CONTACT = {
  phone: '+51 987 613 824',
  whatsapp: '51987613824',
  email: 'administracion@corporaciondelvis.com',
  address: 'Moquegua, Perú',
  hours: 'Lun – Sáb · 7:00 a 19:00 · Operación 24/7',
}

export const NAV = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'flota', label: 'Unidades' },
  { id: 'destinos', label: 'Minas y rutas' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'reservar', label: 'Reservar' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'contacto', label: 'Contacto' },
]

export const STATS = [
  { value: 8, suffix: '', label: 'Años de experiencia', icon: 'medal' },
  { value: 50, suffix: '+', label: 'Unidades en flota', icon: 'bus' },
  { value: 150, suffix: ' mil+', label: 'Pasajeros trasladados', icon: 'worker' },
  { value: 3, suffix: '', label: 'Minas principales atendidas', icon: 'chart' },
]

export const SERVICES = [
  {
    icon: 'Mountain',
    img: 'img/servicio-minero.webp', scene: 'mina', vehicle: 'bus',
    title: 'Transporte de personal minero',
    text: 'Traslado de trabajadores a Cuajone, Quellaveco y Toquepala en buses y minibuses preparados para altura, con conductores acreditados en vías de montaña.',
  },
  {
    icon: 'Truck',
    img: 'img/hero-2.webp', scene: 'mina', vehicle: 'pickup',
    title: 'Alquiler de camionetas 4x4',
    text: 'Camionetas doble cabina equipadas para mina (circulina, pértiga, jaula antivuelco, kit de emergencia), con o sin conductor, por día, mes o proyecto.',
  },
  {
    icon: 'Building2',
    img: 'img/servicio-corporativo.webp', scene: 'ciudad', vehicle: 'minibus',
    title: 'Personal corporativo',
    text: 'Rutas fijas casa–oficina con paraderos optimizados, horarios puntuales y unidades confortables.',
  },
  {
    icon: 'Factory',
    img: 'img/servicio-industrial.webp', scene: 'base', vehicle: 'bus',
    title: 'Turnos mineros e industriales',
    text: 'Cambios de guardia 24/7 para mina, fundición de Ilo, plantas y almacenes, con unidades de respaldo.',
  },
  {
    icon: 'Plane',
    img: 'img/servicio-aeropuerto.webp', scene: 'ciudad', vehicle: 'van',
    title: 'Traslados aeropuerto',
    text: 'Recojo y traslado de ejecutivos y delegaciones con seguimiento de vuelos en tiempo real.',
  },
  {
    icon: 'Route',
    img: 'img/servicio-rutas.webp', scene: 'costa', vehicle: 'van',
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
    use: 'Traslado de personal a mina y cambios de guardia.',
    specs: { Capacidad: 100, Confort: 95, 'Todo terreno': 45 },
  },
  {
    key: 'minibus',
    name: 'Minibús',
    seats: 30,
    kind: 'minibus',
    features: ['Ideal para turnos', 'Ingreso a zonas urbanas', 'GPS + botón de pánico', 'Wi-Fi a bordo'],
    use: 'Turnos en mina, fundición y plantas industriales.',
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
    name: 'Camioneta 4x4 · Alquiler',
    seats: 4,
    kind: 'pickup',
    features: ['Doble cabina 4x4', 'Jaula antivuelco', 'Circulina y pértiga', 'Disponible en alquiler'],
    use: 'Alquiler para operaciones mineras y supervisión de campo, con o sin conductor.',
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
  'Minería', 'Contratistas mineros', 'Fundición y refinería', 'Construcción', 'Energía',
  'Hidrocarburos', 'Agroindustria', 'Logística', 'Manufactura', 'Puertos', 'Gobierno regional', 'Salud',
]

// Mapa regional de cobertura (coordenadas relativas en %). Sede: Moquegua.
export const CITIES = [
  { name: 'Moquegua', x: 50, y: 60, hq: true },
  { name: 'Cuajone', x: 64, y: 47, mine: true },
  { name: 'Quellaveco', x: 72, y: 55, mine: true },
  { name: 'Toquepala', x: 63, y: 72, mine: true },
  { name: 'Ilo', x: 28, y: 80 },
  { name: 'Tacna', x: 72, y: 88 },
  { name: 'Arequipa', x: 32, y: 30 },
  { name: 'Cusco', x: 66, y: 9 },
  { name: 'Lima', x: 10, y: 8 },
]

// Slider principal. Coloca las fotos reales en web/public/img/ con estos nombres.
export const SLIDES = [
  {
    img: 'img/hero-bus.webp',
    pos: 'left',
    scene: 'costa',
    vehicle: 'bus',
    units: [],
    tag: 'Flota moderna',
    title: ['Buses modernos', 'para tu operación'],
    text: 'Irizar i6S y unidades de última generación con aire acondicionado, asientos reclinables y GPS, para viajes largos y seguros.',
  },
  {
    img: 'img/hero-mina.webp',
    scene: 'mina',
    vehicle: 'bus',
    units: ['bus', 'van'],
    tag: 'Transporte de personal minero',
    title: ['Tu personal llega a mina', 'seguro y a tiempo'],
    text: 'Buses, minibuses y vans blancas con GPS para Cuajone, Quellaveco y Toquepala. Conductores con experiencia en vías de montaña.',
  },
  {
    img: 'img/hero-2.webp',
    scene: 'mina',
    vehicle: 'pickup',
    units: ['pickup'],
    tag: 'Alquiler de camionetas 4x4',
    title: ['Camionetas 4x4', 'listas para mina'],
    text: 'Doble cabina con circulina, pértiga y jaula antivuelco. Alquiler por día, mes o proyecto, con o sin conductor.',
  },
  {
    img: 'img/hero-1.webp',
    scene: 'costa',
    vehicle: 'minibus',
    units: ['minibus', 'pickup'],
    tag: 'Turnos 24/7',
    title: ['Cambios de guardia', 'sin detener tu operación'],
    text: 'Cubrimos turnos rotativos día y noche en mina, fundición, puerto y plantas, con unidades de respaldo.',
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
  { file: 'hero-1.webp', title: 'Pan-American Highway (Peru)', author: 'PsamatheM', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:14-Pan-American_Highway_(Peru)-nX-10.jpg' },
  { file: 'hero-2.webp, servicio-eventos.webp', title: 'View of road over the Altiplano in Peru', author: 'Jimmy Harris', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:View_of_road_over_the_Altiplano_in_Peru.jpg' },
  { file: 'hero-3.webp, servicio-aeropuerto.webp', title: 'Miraflores - Lima, Peru at Night', author: 'geezaweezer', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Miraflores_-_Lima,_Peru_at_Night.jpg' },
  { file: 'nosotros.webp', title: 'Carretera Central', author: 'Juan Lozada', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Carretera_Central_-_panoramio.jpg' },
  { file: 'servicio-corporativo.webp', title: 'Bus interior seats', author: 'YauoKami Hogerw 332', license: 'CC0', url: 'https://commons.wikimedia.org/wiki/File:HK_YLD_TMD_Bus_B2_interior_seats_January_2025_R12S_01.jpg' },
  { file: 'hero-mina.webp', title: 'Presa de relaves de Antamina 03', author: 'Chillka de Huari', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Presa_de_relaves_de_Antamina_03.jpg' },
  { file: 'servicio-minero.webp', title: 'Mina Cerro de Pasco', author: 'HighVoltage 5576', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Mina_Cerro_de_Pasco1.jpg' },
  { file: 'servicio-industrial.webp', title: 'Big truck looks small in an open pit mine', author: 'Rob and Stephanie Levy', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Big_truck_looks_small_in_an_open_pit_mine.jpg' },
  { file: 'servicio-rutas.webp', title: 'Pan-American Highway (Peru)', author: 'PsamatheM', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:14-Pan-American_Highway_(Peru)-nX-11.jpg' },
  { file: 'flota/van.webp', title: 'Polster MB Sprinter 519 CDI (recortada y reflejada)', author: 'Lukas 3z', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Polster_MB_Sprinter_519_CDI.jpg' },
  { file: 'flota/bus.webp', title: 'Irizar i6S (recortada)', author: 'Irizar (fotografía de prensa, referencia del cliente)', license: 'Uso con autorización del cliente', url: 'https://www.irizar.com/media-center/noticias/presentacion-del-irizar-i6s-en-australia' },
  { file: 'flota/minibus.webp', title: '2016 Mercedes-Benz Sprinter Super High Minibus (recortada)', author: 'Ethan Llamas', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:2016_Mercedes-Benz_Sprinter_Super_High_Minibus,_front_right.jpg' },
  { file: 'destino-aeropuerto-tacna.webp', title: 'Aeropuerto de Tacna', author: 'Ciudades', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Aeropuerto_de_Tacna_Peru_3.jpg' },
  { file: 'destino-moquegua-urbano.webp', title: 'Plaza de Armas de Moquegua', author: 'Ibrehaut', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Plaza_de_Armas_de_Moquegua_01.jpg' },
  { file: 'flota/pickup.webp', title: 'Toyota Hilux GUN125 2.4 J 4x4 Super White II (recortada)', author: 'Ethan Llamas', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Toyota_Hilux_GUN125_2.4_J_4x4_Super_White_II_02.jpg' },
]

// Destinos frecuentes (distancias y tiempos aproximados desde Moquegua).
export const DESTINATIONS = [
  { name: 'Mina Cuajone', region: 'Torata, Moquegua', km: 35, time: '1 h', tag: 'Minería', img: 'img/servicio-minero.webp', servicio: 'Minero' },
  { name: 'Mina Quellaveco', region: 'Moquegua', km: 40, time: '1 h', tag: 'Minería', img: 'img/hero-2.webp', servicio: 'Minero' },
  { name: 'Mina Toquepala', region: 'Ilabaya, Tacna', km: 120, time: '2 h 30', tag: 'Minería', img: 'img/servicio-industrial.webp', servicio: 'Minero' },
  { name: 'Moquegua – Samegua', region: 'Rutas urbanas', km: 8, time: '20 min', tag: 'Corporativo', img: 'img/destino-moquegua-urbano.webp', servicio: 'Personal corporativo' },
  { name: 'Ilo – Puerto y fundición', region: 'Costa de Moquegua', km: 95, time: '1 h 20', tag: 'Industrial', img: 'img/servicio-rutas.webp', servicio: 'Turnos industriales' },
  { name: 'Aeropuerto de Tacna', region: 'Tacna', km: 160, time: '2 h 15', tag: 'Aeropuerto', img: 'img/destino-aeropuerto-tacna.webp', servicio: 'Aeropuerto' },
  { name: 'Arequipa', region: 'Sur', km: 230, time: '3 h 30', tag: 'Corporativo', img: 'img/hero-1.webp', servicio: 'Personal corporativo' },
]

export const SERVICE_TYPES = [
  { key: 'Minero', icon: 'Mountain', text: 'Personal a mina' },
  { key: 'Alquiler de camioneta', icon: 'Truck', text: 'Camionetas 4x4 para mina' },
  { key: 'Personal corporativo', icon: 'Building2', text: 'Rutas casa–oficina' },
  { key: 'Turnos industriales', icon: 'Factory', text: 'Turnos rotativos 24/7' },
  { key: 'Aeropuerto', icon: 'Plane', text: 'Traslados y recojos' },
]
