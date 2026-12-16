import { SITE } from '../data/site';

export const abs = (path: string) => new URL(path, SITE.url).href;

export interface Crumb {
  name: string;
  path: string;
}

/** Salseo como organización y negocio local (planificador de eventos). */
export function negocioNode() {
  return {
    '@type': ['Organization', 'EventPlanner'],
    '@id': abs('/#salseo'),
    name: 'Salseo',
    alternateName: ['Salseo Bilbao', 'Salseo Producciones', 'El Tardeo Salsero'],
    legalName: SITE.razonSocial,
    taxID: SITE.nif,
    url: abs('/'),
    logo: abs('/og/salseo-logo.png'),
    image: abs('/og/salseo.jpg'),
    description:
      'Productora y promotora de eventos de Bilbao: tardeos, fiestas patronales, salas, grandes eventos y bodas, con producción integral.',
    telephone: '+34685718674',
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Calle Iturgitxi 3, 1.º B',
      postalCode: '48630',
      addressLocality: 'Gorliz',
      addressRegion: 'Bizkaia',
      addressCountry: 'ES',
    },
    areaServed: ['Bizkaia', 'Gipuzkoa', 'Cantabria', 'Euskadi'].map((name) => ({ '@type': 'AdministrativeArea', name })),
    sameAs: [SITE.instagram, SITE.instagramDonosti, 'https://www.tiktok.com/@salseobilbao'],
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': abs('/#web'),
    url: abs('/'),
    name: 'Salseo',
    inLanguage: 'es-ES',
    publisher: { '@id': abs('/#salseo') },
  };
}

export function webPageNode(o: { path: string; name: string; description: string; type?: string; image?: string; hasBreadcrumb?: boolean }) {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': abs(o.path) + '#pagina',
    url: abs(o.path),
    name: o.name,
    description: o.description,
    inLanguage: 'es-ES',
    isPartOf: { '@id': abs('/#web') },
    about: { '@id': abs('/#salseo') },
    ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(o.image) } } : {}),
    ...(o.hasBreadcrumb ? { breadcrumb: { '@id': abs(o.path) + '#migas' } } : {}),
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(path) + '#migas',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqNode(path: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': abs(path) + '#preguntas',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
