/** Las fiestas acaban al terminar el 6 de enero de 2027, hora de Madrid */
export const NAVIDAD_FIN = Date.parse('2027-01-07T00:00:00+01:00');

/**
 * Para no generar nada navideño pasada la fecha. Las páginas pre-generadas antes de
 * ese día lo llevan en su HTML: ahí decide el navegador, con la clase «navidad» que
 * BaseLayout pone en <html>.
 */
export const esNavidad = () => Date.now() < NAVIDAD_FIN;

/** Estrella de cuatro puntas, en un viewBox de 24 × 22 */
export const ESTRELLA = 'M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4z';
