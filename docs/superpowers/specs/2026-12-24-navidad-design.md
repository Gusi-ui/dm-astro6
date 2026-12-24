# Detalle de Navidad en la web (24/12/2026)

## Por qué

Gusi quiere conmemorar las fiestas con una lluvia de estrellas que caiga como nieve y algún otro
detalle propio de la asociación, sin que la web deje de ser accesible.

## Qué se ve

- En todas las páginas: estrellas en los colores del logotipo, una estrella sobre el logotipo y una
  guirnalda bajo el menú.
- En la portada (ES y CA): «Felices fiestas de parte de DiverMataró» en la etiqueta del hero y una
  tarjeta con un deseo para 2027.
- Hasta el 6 de enero de 2027 incluido (hora de Madrid). Después desaparece solo.

## Lo que no puede pasar

- Movimiento sin control (WCAG 2.2.2): hay un botón para pararlo, que recuerda la elección. Con
  «reducir movimiento» no hay estrellas cayendo ni botón.
- Estorbar a los clics, al teclado o a los lectores de pantalla.
- Perder rendimiento: sin librerías y sin animar cuando está parado o la pestaña está oculta.

## Enfoques considerados

Gusi vio tres bocetos animados: A (solo estrellas), B (estrellas y saludo) y C (además, guirnalda y
tarjeta). Eligió la C.

## Cómo se retira

El navegador comprueba la fecha, porque los artículos se generan al publicar y no en cada visita.
Pasadas las fiestas, basta con borrar `src/components/navidad/`, `src/lib/navidad.ts` y sus usos.
