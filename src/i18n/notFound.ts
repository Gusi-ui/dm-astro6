/**
 * Textos de la página de error 404. El catalán, pendiente de revisión por un socio.
 */

type Key = 'title' | 'description' | 'heading' | 'text' | 'home' | 'blog' | 'map' | 'contact';

export const notFound: { es: Record<Key, string>; ca: Record<Key, string> } = {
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
  ca: {
    title: 'Pàgina no trobada | DiverMataró',
    description: 'La pàgina que busques no existeix o ha canviat d’adreça.',
    heading: 'No trobem aquesta pàgina',
    text: 'Potser ha canviat d’adreça o l’enllaç té un error. Des d’aquí pots continuar:',
    home: 'Ves a l’inici',
    blog: 'Llegeix el blog',
    map: 'Obre el mapa accessible',
    contact: 'Contacta’ns',
  },
};
