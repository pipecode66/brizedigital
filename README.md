# Brize Digital

Sitio en español de marketing digital, pauta y desarrollo de software. Funciona como una página estática. Incluye seis proyectos iniciales y otros seis que se muestran con **Ver más proyectos**. Los filtros recorren la selección completa.

## Despliegue desde GitHub

Conecta el alojamiento estático a la rama `main` de [pipecode66/brizedigital](https://github.com/pipecode66/brizedigital) y configura la compilación desde la raíz. El sitio no requiere variables de entorno ni base de datos.

| Ajuste | Valor |
| --- | --- |
| Framework | Vite |
| Versión de Node.js probada | 24 |
| Instalación | `npm ci` |
| Compilación | `npm run build` |
| Directorio de publicación | `dist` |

## Abrir y editar

- Para trabajar en el código, ejecuta `npm ci` y `npm run dev` desde la raíz del repositorio.
- `npm run build` verifica TypeScript y genera la carpeta `dist/`. Esta carpeta se crea en cada compilación y se excluye de Git.
- Después de compilar, ejecuta `npm run preview` o abre `dist/index.html` en tu navegador. Mantén las carpetas de recursos junto al archivo.

## Contenido y contacto

- [index.html](index.html) contiene portada, navegación, resumen de servicios, marcas de marketing y enlaces de contacto.
- [src/catalog.ts](src/catalog.ts) contiene los servicios detallados, las fichas de los proyectos y la lista de clientes de software. El catálogo es una selección manual de [pipecode66](https://github.com/pipecode66?tab=repositories). La página no necesita tokens ni acceso a repositorios privados.
- Para sumar un proyecto, agrega un registro en `projects` y guarda su imagen como `public/proyectos/<id>.webp`. Las capturas de gestión, inventario y puntos usan datos de ejemplo. Lente es una demostración.
- [src/main.ts](src/main.ts) gestiona el menú, los filtros, los diálogos y los mensajes sugeridos. Si cambia el correo o el número, revisa también [index.html](index.html) y [src/booking.ts](src/booking.ts).
- Los botones de contacto abren WhatsApp o el cliente de correo. El visitante decide si envía el mensaje.
- El proyecto de Sacramento Mechanic's se presenta en la web pública como Rapi Mobile Mechanic.

## Precios y citas

- [src/offers.ts](src/offers.ts) define los servicios, las tarifas en COP y la conversión. Los planes de contenido se cobran al mes y el cliente paga la inversión publicitaria aparte. Los precios de software son orientativos por proyecto.
- Para España y Estados Unidos, Starter parte de 850.000 COP y Pro cuesta 1.350.000 COP. El software suma 150.000 COP a cada precio, incluidos ambos extremos del rango de la landing page. La conversión se aplica después de estos ajustes.
- [src/pricing.ts](src/pricing.ts) propone el país según la zona horaria del navegador. Con la zona UTC se usa la configuración regional. El visitante puede elegir otro país tanto en precios como en la cita. La elección manual tiene prioridad.
- Las cotizaciones de EUR y USD se consultan en [Frankfurter](https://frankfurter.dev/) por fecha de Bogotá. Se conserva la última referencia válida en el navegador. Si no hay conexión ni datos guardados, se usa la [referencia inicial](https://api.frankfurter.dev/v2/rates?base=COP&quotes=EUR,USD&date=2026-12-18). La página muestra la fecha de la tasa utilizada.
- El agendador abre WhatsApp con la solicitud, el servicio, el precio si aplica y la hora de Bogotá cuando difiere de la zona local. La web no almacena los datos personales del formulario. Brize confirma la disponibilidad por chat. El formulario no reserva horarios en un calendario.
- Con Node.js 24, `npm test` comprueba las tarifas y la selección de país.

## Identidad visual

La paleta está en [src/style.css](src/style.css). El símbolo naranja de Brize y las fuentes Gotham y Urbancat proceden de la carpeta de marca. Las variantes para la web están en `public/images` y `public/fonts`. Conviene verificar que las licencias de las fuentes permitan su uso web comercial antes de publicar.

Los logos de la sección de contenido profesional se sirven desde `public/marcas/`. Las fuentes son el [catálogo de FERSAUTOS](https://www.fersautos.co/vehiculos/), [Inchcape Colombia](https://www.inchcape.com.co/vehiculos-comerciales) para DFSK y Mack, [Rosé Bridal Collection](https://www.rosebridalcollection.net/) y [Producciones y Eventos Premier](https://www.facebook.com/ProduccionesyEventosPremier/).

La portada combina dos recursos creados con la herramienta integrada de generación de imágenes. Los textos completos usados para generarlos quedan junto a esta guía.

| Recurso | Instrucciones |
| --- | --- |
| [Astronauta con el símbolo de Brize](public/images/astronauta.webp) | [Prompt del astronauta](docs/astronauta.txt) |
| [Cielo](public/images/cielo.webp) | [Prompt del cielo](docs/cielo.txt) |

## Referencias de los servicios

Para definir la estrategia, los canales, los contenidos y la medición se consultaron la [guía de marketing digital de Oracle](https://www.oracle.com/es/cx/marketing/digital-marketing/) y la [guía de estrategias de Santander X](https://www.santanderx.com/es/blog/Estrategias-de-marketing-digital.html). El alcance de la gestión de pauta se basó en las funciones de planificación, optimización e informes descritas por [IEBS](https://www.iebschool.com/hub/trafficker-digital-que-es-y-que-funciones-desarrolla-marketing-digital/) y [UNIR FP](https://unirfp.unir.net/revista/comercio-marketing/trafficker-digital-funciones/).
