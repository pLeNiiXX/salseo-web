/**
 * Datos de Salseo. Todo lo que hay aquí sale de su web actual (salseoproducciones.com),
 * de su aviso legal o de sus crónicas.
 */
import type { ImageMetadata } from 'astro';

import cabinaNeon from '../assets/fotos/cabina-neon.jpg';
import photocallCorazones from '../assets/fotos/photocall-corazones.jpg';
import glitterTarros from '../assets/fotos/glitter-tarros.jpg';
import algodon from '../assets/fotos/algodon-azucar.jpg';
import palomitasCae from '../assets/fotos/palomitas-cae.jpg';
import carpaNoche from '../assets/fotos/carpa-noche.jpg';
import nochePlaza from '../assets/fotos/noche-plaza.jpg';
import escenarioArcos from '../assets/fotos/escenario-arcos.jpg';
import escenarioPabellon from '../assets/fotos/escenario-pabellon.jpg';
import palomitasChica from '../assets/fotos/palomitas-chica.jpg';

import lBilbao from '../assets/logos/ayunta-bilbao.png';
import lBarakaldo from '../assets/logos/barakaldo.png';
import lLeioa from '../assets/logos/leioa-logo.png';
import lPlentzia from '../assets/logos/plentzia-ayunta.png';
import lCastro from '../assets/logos/castro-urdiales.png';
import lRiano from '../assets/logos/ayunta-riano.png';
import lGuriezo from '../assets/logos/ayunta-guriezoo.png';
import lAmpuero from '../assets/logos/ayunta-guriezo.png';
import lBec from '../assets/logos/bec.png';
import lEuskalduna from '../assets/logos/euskalduna.png';
import lAthletic from '../assets/logos/athetic-club-logo.png';
import lBarakaldoCf from '../assets/logos/barakaldo-2.png';
import lFever from '../assets/logos/fever-logo.png';
import lSotileza from '../assets/logos/sotileza-en-blanco.png';
import lBombon from '../assets/logos/bombon-blanco.png';
import lCaramelo from '../assets/logos/caramelo-blanco.png';
import lAura from '../assets/logos/aura-logo-blanco.png';
import lBudha from '../assets/logos/logo-balnco-budha.png';
import lPandora from '../assets/logos/pandora-logo-blanco.png';
import lRose from '../assets/logos/rose-logo-balnco.png';
import lDike from '../assets/logos/logo-dike-blanco.png';
import lMoma from '../assets/logos/logo-moma.png';
import lZmare from '../assets/logos/logo-zamare.png';
import lPlayaMadre from '../assets/logos/playa-madre-logo-blanco.png';
import lGogorregi from '../assets/logos/gogorregi.png';

export const SITE = {
  nombre: 'Salseo',
  marca: 'Salseo Producciones',
  razonSocial: 'Salseo Bilbao S.L.',
  nif: 'B19417310',
  domicilio: 'Calle Iturgitxi 3, 1.º B, 48630 Gorliz (Bizkaia)',
  telefono: '685 718 674',
  telefonoHref: 'tel:+34685718674',
  whatsapp: '34685718674',
  email: 'salseoproducciones@gmail.com',
  instagram: 'https://www.instagram.com/salseobilbao/',
  instagramHandle: '@salseobilbao',
  entradas: 'https://web.fourvenues.com/es/salseo-bilbao',
  entradasBig: 'https://site.fourvenues.com/es/salseo-big-events',
  instagramDonosti: 'https://www.instagram.com/salseodonosti/',
  url: 'https://www.salseoproducciones.com',
} as const;

/** Enlace de WhatsApp con el mensaje ya escrito. */
export const wa = (texto: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(texto)}`;
export const mail = (asunto: string, cuerpo = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(asunto)}${cuerpo ? `&body=${encodeURIComponent(cuerpo)}` : ''}`;

export const NAV = [
  { href: '/ayuntamientos/', label: 'Ayuntamientos' },
  { href: '/salas/', label: 'Salas' },
  { href: '/grandes-eventos/', label: 'Grandes eventos' },
  { href: '/bodas/', label: 'Bodas' },
  { href: '/quienes-somos/', label: 'Quiénes somos' },
  { href: '/diario/', label: 'Diario' },
];

export interface Puesto {
  id: string;
  nombre: string;
  texto: string;
  pegatina: string;
  foto: ImageMetadata;
  alt: string;
}

/** La feria: lo que Salseo monta alrededor del escenario (de «Quiénes somos» de su web). */
export const FERIA: Puesto[] = [
  {
    id: 'cabina',
    nombre: 'La Cabina Salseo',
    texto: 'El altar de la fiesta. Arcos propios, cuatro decoraciones a elegir y el DJ dentro, mirando a la gente.',
    pegatina: '4 estilos',
    foto: cabinaNeon,
    alt: 'La cabina de Salseo con su letrero de neón, flores y un corazón luminoso, con el público delante',
  },
  {
    id: 'photocall',
    nombre: 'El photocall de tu fiesta',
    texto: 'Con la imagen del pueblo, de la sala, de la empresa o de la pareja. Y, si queréis, Polaroid para llevaros la foto al momento.',
    pegatina: 'Polaroid',
    foto: photocallCorazones,
    alt: 'Cuadrilla con sombreros vaqueros rosas y gafas de corazón posando en el photocall magenta y amarillo de Salseo',
  },
  {
    id: 'brilli',
    nombre: 'El paraíso del brilli-brilli',
    texto: 'Rincón de maquillaje con glitter, espejos con luz y calcomanías de brillantina hechas para cada evento.',
    pegatina: 'brilli-brilli',
    foto: glitterTarros,
    alt: 'Tarros de purpurina de colores sobre una mesa de pelo rosa en el rincón de maquillaje',
  },
  {
    id: 'dulce',
    nombre: 'Rincón dulce',
    texto: 'Gominolas de todos los colores y una máquina de algodón de azúcar que no descansa.',
    pegatina: 'algodón al momento',
    foto: algodon,
    alt: 'Una chica prepara algodón de azúcar rosa en la máquina del rincón dulce',
  },
  {
    id: 'palomitas',
    nombre: 'Palomitas',
    texto: 'Nuestro puesto más clásico: una máquina industrial de 1.700 W haciendo palomitas durante toda la fiesta.',
    pegatina: '1.700 W',
    foto: palomitasCae,
    alt: 'Palomitas cayendo en un cucurucho de rayas rojas y blancas',
  },
  {
    id: 'carpas',
    nombre: 'Carpas salseras',
    texto: 'Carpas propias y rotuladas para montar una feria de verdad alrededor del escenario.',
    pegatina: 'carpas propias',
    foto: carpaNoche,
    alt: 'Carpa rotulada con el logo de Salseo iluminada de noche, con gente haciendo cola en el puesto',
  },
];

/** Producción integral 360 (de «Servicios» de su web). */
export const PRODUCCION = [
  { n: '01', nombre: 'Sonido', texto: 'Equipo profesional ajustado a cada espacio. Una plaza no suena como un pabellón, y se nota.' },
  { n: '02', nombre: 'Luces', texto: 'Iluminación pensada para acompañar cada momento, de la primera canción de la tarde a la última de la noche.' },
  { n: '03', nombre: 'DJs y animación', texto: 'Gente que sabe leer al público: cuándo toca subir, cuándo toca el himno y cuándo toca que cante todo el mundo.' },
  { n: '04', nombre: 'Visuales, maquillaje y glitter', texto: 'Lo que se ve también es fiesta: visuales, brilli-brilli y un photocall que nadie se salta.' },
  { n: '05', nombre: 'Accesorios y dinámicas', texto: 'Sombreros, gafas de corazón, abanicos y dinámicas para que nadie se quede mirando desde la barra.' },
];

export interface Puerta {
  href: string;
  nombre: string;
  bajada: string;
  foto: ImageMetadata;
  alt: string;
}

export const PUERTAS: Puerta[] = [
  {
    href: '/ayuntamientos/',
    nombre: 'Ayuntamientos',
    bajada: 'Fiestas patronales y tardeos de los que se habla hasta las del año que viene.',
    foto: nochePlaza,
    alt: 'Plaza llena de noche frente al escenario de Salseo, con los brazos en alto',
  },
  {
    href: '/salas/',
    nombre: 'Salas',
    bajada: 'Tardeos, noches y temáticas con sus puestos, su decoración y sus DJs.',
    foto: escenarioArcos,
    alt: 'Escenario de Salseo bajo una estructura de arcos iluminada en violeta',
  },
  {
    href: '/grandes-eventos/',
    nombre: 'Grandes eventos',
    bajada: 'Formato festival para miles de personas, sin que sea un caos.',
    foto: escenarioPabellon,
    alt: 'Pabellón lleno ante un escenario con focos y la pantalla de Salseo',
  },
  {
    href: '/bodas/',
    nombre: 'Bodas',
    bajada: 'Ceremonia, cóctel, comida y fiesta: la música de todo el día, sin cambiar de manos.',
    foto: palomitasChica,
    alt: 'Invitada con vestido de flores cogiendo palomitas del carrito en un jardín',
  },
];

export interface Cliente {
  nombre: string;
  logo: ImageMetadata;
  tipo: 'ayuntamiento' | 'recinto' | 'sala';
}

/** «Ya han pasado por Salseo» (logos de su web). */
export const CLIENTES: Cliente[] = [
  { nombre: 'Ayuntamiento de Bilbao', logo: lBilbao, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Barakaldo', logo: lBarakaldo, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Leioa', logo: lLeioa, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Plentzia', logo: lPlentzia, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Castro Urdiales', logo: lCastro, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Riaño', logo: lRiano, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Guriezo', logo: lGuriezo, tipo: 'ayuntamiento' },
  { nombre: 'Ayuntamiento de Ampuero', logo: lAmpuero, tipo: 'ayuntamiento' },
  { nombre: 'BEC, Bilbao Exhibition Centre', logo: lBec, tipo: 'recinto' },
  { nombre: 'Euskalduna Bilbao', logo: lEuskalduna, tipo: 'recinto' },
  { nombre: 'Athletic Club', logo: lAthletic, tipo: 'recinto' },
  { nombre: 'Barakaldo CF', logo: lBarakaldoCf, tipo: 'recinto' },
  { nombre: 'Fever', logo: lFever, tipo: 'recinto' },
  { nombre: 'Sotileza', logo: lSotileza, tipo: 'sala' },
  { nombre: 'Bombón Club', logo: lBombon, tipo: 'sala' },
  { nombre: 'Caramelo', logo: lCaramelo, tipo: 'sala' },
  { nombre: 'Aura Club', logo: lAura, tipo: 'sala' },
  { nombre: 'Budha', logo: lBudha, tipo: 'sala' },
  { nombre: 'Pandora', logo: lPandora, tipo: 'sala' },
  { nombre: 'Rosé', logo: lRose, tipo: 'sala' },
  { nombre: 'Dike', logo: lDike, tipo: 'sala' },
  { nombre: 'Moma', logo: lMoma, tipo: 'sala' },
  { nombre: 'Zmare', logo: lZmare, tipo: 'sala' },
  { nombre: 'Playa Madre', logo: lPlayaMadre, tipo: 'sala' },
  { nombre: 'Gogorregi', logo: lGogorregi, tipo: 'sala' },
];

/** Datos verídicos contados como cotilleo. Fuentes: su web, Deia y Fourvenues (ver investigacion/universo.md). */
export const SALSEOS = [
  { titular: 'En San Mamés se agotaron las 1.000 entradas.', detalle: 'Diciembre de 2024, anillo VIP. Hubo que abrir otra fecha con otras 1.000.' },
  { titular: 'En el BEC, la erromería y el reggaetón compartieron cartel.', detalle: 'Y el euskera y el tech-house: todo en la misma tarde del Mega Salseo.' },
  { titular: 'La máquina de palomitas tiene 1.700 W.', detalle: 'Industrial. Hace palomitas de la primera canción a la última.' },
  { titular: 'Las calcomanías de brillantina se hacen para cada evento.', detalle: 'Cada fiesta lleva las suyas. Coleccionarlas ya es otro plan.' },
  { titular: 'La cabina tiene cuatro decoraciones.', detalle: 'Lo difícil no es montarla: es elegir.' },
];

/** La historia por capítulos (BORME, Instagram, Deia, su web y Fourvenues). */
export const HISTORIA = [
  { fecha: 'Septiembre de 2024', titulo: 'Nace Salseo Bilbao S.L.', texto: 'Una productora con una obsesión: que las fiestas funcionen de verdad.' },
  { fecha: '5 de octubre de 2024', titulo: 'Primer tardeo propio, en Moma', texto: 'Lo anunciamos «para poner Moma patas arriba». Hemos vuelto unas cuantas veces.' },
  { fecha: 'Diciembre de 2024', titulo: 'San Mamés, dos veces', texto: 'Tardeo en el anillo VIP: se agotaron las 1.000 entradas y abrimos otra fecha con 1.000 más.' },
  { fecha: '2025', titulo: 'Salimos del Botxo', texto: 'Donostia, la costa cántabra y Aste Nagusia en Gogorregi. El tardeo ya no cabía solo en Bilbao.' },
  { fecha: '27 de diciembre de 2025', titulo: 'Mega Salseo en el BEC', texto: 'Erromería, euskera, urbano y tech-house en la misma tarde. Y Bresh para cerrar.' },
  { fecha: '29 de abril de 2026', titulo: 'La previa de una final europea', texto: 'Palomitas, algodón de azúcar y maquillaje en la Fan Zone del Bilbao Basket, en Miribilla.' },
];

/** Formatos propios con nombre (Fourvenues e Instagram). */
export const MARCAS_FIESTA = ['Tardeo Salsero', 'Mega Salseo', 'Pink Night', 'Perreo Night', 'Sunset Tardeo', 'Tardeo Costero'];

/** Dónde ha habido salseo (su web, Fourvenues e Instagram). */
export const LUGARES = ['Bilbao', 'Barakaldo', 'Leioa', 'Plentzia', 'Barrika', 'Donostia', 'Castro Urdiales', 'Guriezo', 'Ampuero', 'Noja', 'Isla', 'Riaño'];

/**
 * Próximos Salseos. Se mantienen a mano (o se sustituyen por el widget de Fourvenues).
 * Fuente: Fourvenues y bio de @salseodonosti a 28 sep 2026. Las fechas pasadas se ocultan solas.
 */
export const PROXIMOS = [
  { fecha: '2026-10-10', nombre: 'Victoria Eugenia × Salseo', lugar: 'Donostia', horario: '18:00 – 00:00', inicio: '2026-10-10T18:00:00+02:00', verificado: true, url: 'https://site.fourvenues.com/es/salseo-big-events/events/victoria-eugenia-x-salseo-10-10-2026-I8ZQ' },
  { fecha: '2026-10-17', nombre: 'Salseo · Cripta', lugar: 'Donostia', horario: '', url: 'https://site.fourvenues.com/es/salseo-big-events' },
  { fecha: '2026-10-30', nombre: 'Salseo · GU', lugar: 'Donostia', horario: '', url: 'https://site.fourvenues.com/es/salseo-big-events' },
  { fecha: '2026-10-31', nombre: 'Anoeta × Salseo', lugar: 'Donostia', horario: '', url: 'https://site.fourvenues.com/es/salseo-big-events' },
];

/** Formatos (de las páginas de servicios de su web). */
export const FORMATOS = {
  ayuntamientos: [
    { nombre: 'Tardeos familiares', texto: 'La plaza llena de tarde, con peques, aitonas y cuadrillas compartiendo pista.' },
    { nombre: 'Eventos de tarde y noche', texto: 'Empezamos con sol y terminamos con luces: la fiesta cambia de marcha sin cambiar de sitio.' },
    { nombre: 'Programaciones festivas', texto: 'Varios días de fiestas pensados de una vez, con un hilo que los une.' },
    { nombre: 'Eventos especiales', texto: 'Cuando el pueblo tiene algo que celebrar fuera del calendario de fiestas.' },
  ],
  salas: [
    { nombre: 'Tardeos', texto: 'La sala abierta de tarde, con el ambiente que normalmente llega a las tres de la mañana.' },
    { nombre: 'Eventos nocturnos', texto: 'Noches con concepto: decoración, puestos, animación y DJs que saben lo que hacen.' },
    { nombre: 'Sesiones especiales', texto: 'Fiestas temáticas con su atrezo, su photocall y sus acciones.' },
    { nombre: 'Programación puntual o continua', texto: 'Una fecha suelta o una temporada entera, con la misma energía la primera y la última.' },
  ],
};
