/**
 * Textos de la página de error 404. El catalán llegará cuando lo revise el socio;
 * mientras tanto, la página sale en castellano (ver src/pages/404.astro).
 */

type Key = 'title' | 'description' | 'heading' | 'text' | 'home' | 'blog' | 'map' | 'contact';

export const notFound: { es: Record<Key, string>; ca: Partial<Record<Key, string>> } = {
  es: {
    title: 'Página no encontrada | DiverMataró',
    description: 'La página que buscas no existe o ha cambiado de dirección.',
    heading: 'No encontramos esta página',
    text: 'Puede que haya cambiado de dirección o que el enlace tenga un error. Desde aquí puedes seguir:',
    home: 'Ir al inicio',
    blog: 'Leer el blog',
    map: 'Abrir el mapa accesible',
    contact: 'Contactar',
  },
  ca: {},
};
