/**
 * Datos estructurados (schema.org) de la asociación, compartidos por la portada y
 * los artículos. El @id permite a Google entender que es siempre la misma entidad.
 */

const SITE_URL = 'https://divermataro.org/';

export const ORGANIZATION_ID = `${SITE_URL}#organization`;

/** Lo mínimo para identificarla como autora y editora de un artículo */
export const organizationRef = {
  '@type': 'NGO',
  '@id': ORGANIZATION_ID,
  name: 'DiverMataró',
  alternateName: 'Asociación Diversidad Funcional Mataró',
  url: SITE_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}icon-512.png`,
    width: 512,
    height: 512,
  },
};

/** Ficha completa, solo en la portada */
export const organization = {
  ...organizationRef,
  alternateName: [
    'Asociación Diversidad Funcional Mataró',
    'Associació Diversitat Funcional Mataró',
  ],
  legalName: 'ASSOCIACIO DIVERMATARO',
  foundingDate: '2019',
  email: 'info@divermataro.org',
  telephone: '+34674506080',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mataró',
    addressRegion: 'Barcelona',
    addressCountry: 'ES',
  },
  areaServed: { '@type': 'City', name: 'Mataró' },
  sameAs: [
    'https://www.facebook.com/groups/divermataro',
    'https://www.instagram.com/divermataro/',
    'https://www.youtube.com/@divermataro',
  ],
};

/** El sitio: Google toma de aquí el nombre que muestra en los resultados */
export const website = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}#website`,
  url: SITE_URL,
  name: 'Diversidad Funcional Mataró',
  alternateName: 'DiverMataró',
  inLanguage: ['es', 'ca'],
  publisher: { '@id': ORGANIZATION_ID },
};
