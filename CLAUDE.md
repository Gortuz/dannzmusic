# DANNZ Music — Sitio web

Sitio web para DANNZ Music, músico de bodas y eventos en Ecuador (saxofón, violín, canto y piano). Objetivo principal: que una pareja vea el trabajo, entienda los paquetes y pida una cotización por WhatsApp. Objetivo secundario: dar a conocer las clases de música.

Idioma del sitio: español (Ecuador). Sin versión en inglés en la primera versión.

## Decisiones tomadas (nov 2026)

- **Una sola persona:** el sitio presenta a DANNZ; en Nosotros se presenta como Danny, músico profesional formado en el Conservatorio Nacional de Música, con más de 20 años de trayectoria (texto del cliente, dic 2026). Él decide con cada cliente si suma más músicos; Dúo y Trío son formatos, no un grupo fijo. No presentar músicos acompañantes como parte fija del grupo; los videos de galería pueden mostrarlos (dic 2026: Canon con piano y violín, video de violín).
- **Edición:** solo el desarrollador edita el contenido, en archivos de `src/content/`. Sin CMS ni panel.
- **Precios:** mostrar solo "desde $X". Todo lo de negocio (anticipo, IVA, horas extra, transporte, sonido, cancelación) se conversa por WhatsApp, no va en el sitio.
- **Fotos:** cada foto puede tener crédito de fotógrafo opcional (`fotografo`, `fotografoUrl`). Si no tiene, no se muestra nada.
- **Contenido extensible:** agregar servicios, paquetes o secciones debe ser tan simple como agregar un archivo en `src/content/`.
- **Primera versión publicable:** Inicio, Servicios, Paquetes, Contacto y aviso de clases. Galería, Repertorio, Nosotros y `/clases` vienen después.
- **Logo:** lo rehacemos nosotros con el texto corregido. Mientras tanto, logotipo en texto.
- **Analítica:** sí, herramienta por definir (ver `docs/preguntas.md`).
- **Bot de WhatsApp:** idea para más adelante, fuera de la primera versión.

## Marca

- Estilo: elegante, premium, tipo invitación de boda de lujo. Negro y dorado, mucho espacio en blanco (negro), líneas finas.
- Fondo: negro (`#0B0B0B` aprox.), con un patrón sutil de rombos como el de la tarjeta.
- Dorado: muestrear el color real del logo. Valor inicial: `#D9B166`.
- Tipografía: serif de alto contraste y trazo fino para títulos (Cormorant Garamond o similar, en mayúsculas con espaciado amplio), sans-serif limpia para texto (Jost o Inter).
- Logo: saxofón en línea dorada + "DANNZ" + subtítulo. El archivo actual dice "LESONS": está mal escrito, debe ser "LESSONS". Pedir el logo corregido o rehacer el texto antes de publicar.
- Tono de texto: cálido, seguro, sin exagerar. Frases cortas. Hablar a la pareja ("tu boda", "su ceremonia").

## Stack

- Astro + Tailwind CSS, sitio estático.
- Contenido editable en archivos (Content Collections, Markdown/JSON), no dentro de componentes: paquetes, repertorio, testimonios, galería.
- Hosting estático (Cloudflare Pages, Netlify o Vercel) con el dominio propio.
- Sin base de datos ni login. El formulario de cotización arma un mensaje y abre WhatsApp.
- Imágenes con `astro:assets` (WebP/AVIF, tamaños responsivos). Videos: YouTube o Vimeo embebidos con carga diferida, o archivos cortos optimizados.
- Móvil primero: la mayoría de las visitas vendrán de Instagram y WhatsApp.

## Dominio

- Dominio elegido: `dannzmusic` (disponible). Preferir `dannzmusic.com`. Opcional: `.ec` como redirección.
- Después de comprarlo: correo `contacto@dannzmusic.com` y las metaetiquetas con el dominio definitivo.

## Estructura del sitio

Una página principal con anclas más una página aparte para clases.

| Ruta | Sección | Contenido |
|---|---|---|
| `/` | Inicio | Portada con foto, "DANNZ Music", frase de venta, descripción, ubicación, botones "Cotizar mi evento" y "Ver presentaciones" (galería) |
| `/#servicios` | Servicios | Ceremonia, cóctel, recepción/baile, otros eventos. Aviso de clases con enlace a `/clases` |
| `/#paquetes` | Paquetes | Solista, Dúo, Trío con precios y botón de cotizar. Descarga de brochure (PDF) |
| `/#repertorio` | Repertorio | Estilos y canciones por momento de la boda |
| `/#galeria` | Galería | Fotos y videos de presentaciones |
| `/#nosotros` | Nosotros | Biografía e instrumentos (testimonios pospuestos, dic 2026) |
| `/#contacto` | Contacto | WhatsApp, redes, formulario de cotización |
| `/clases` | Clases | Página aparte: instrumentos, modalidad, precios, cómo reservar |

Aviso de clases: una sola tarjeta, en Servicios (dic 2026: el cliente pidió mostrarlo una sola vez; se quitó del pie de página), con el texto "¿Quieres aprender? Conoce nuestras clases de música" y enlace a `/clases`. No debe competir con el botón principal de cotizar.

## Paquetes (precios referenciales, confirmar los definitivos)

| Paquete | Precio | Incluye |
|---|---|---|
| Solista | $95 | 1 hora. Saxofón, violín, canto o piano según disponibilidad |
| Dúo musical | $150 | 1 hora. Dos músicos, combinaciones instrumentales, cinco canciones elegidas por el cliente |
| Trío musical | $200 | 1 hora. Tres músicos, formatos instrumentales o vocales |

Nota al pie visible: los precios pueden variar según transporte, amplificación, horas adicionales e impuestos. Validar vigencia y qué incluye cada paquete antes de publicar. Guardar esto en `src/content/paquetes/`.

## Fases de trabajo

1. **Base:** crear el proyecto Astro + Tailwind, tokens de marca (colores, fuentes), layout, navegación fija y pie de página.
2. **Portada y servicios:** Inicio y Servicios con el aviso de clases.
3. **Paquetes y cotización:** tarjetas de paquetes, formulario (fecha, lugar, tipo de evento, paquete, mensaje) que abre WhatsApp con el texto armado.
4. **Contenido visual:** Galería, Repertorio, Nosotros y testimonios.
5. **Página de clases:** `/clases` con su propio contacto por WhatsApp.
6. **Calidad:** SEO local (Ecuador, ciudad del músico), Open Graph, `sitemap.xml`, accesibilidad, rendimiento (Lighthouse móvil > 90).
7. **Publicación:** comprar dominio, desplegar, probar en celulares reales, enlazar desde Instagram.

## Reglas para Claude Code

- Preguntar antes de inventar datos del músico: nombre real, ciudad, años de experiencia, instrumentos, repertorio. Usar marcadores `TODO:` visibles, nunca testimonios ni cifras inventadas.
- No agregar librerías pesadas sin necesidad. Animaciones sutiles (aparecer al hacer scroll), nada que afecte el rendimiento móvil.
- Todo texto visible en español. Todo el contenido editable debe vivir en `src/content/`.
- Hacer commits pequeños por fase y probar con `npm run build` antes de cada uno.

## Material que debe entregar el cliente

- [ ] Logo corregido ("LESSONS") en SVG o PNG de alta resolución
- [ ] Fotos de presentaciones (mínimo 12) y videos (3 a 6 cortos, con enlace o archivo)
- [ ] Precios definitivos y qué incluye cada paquete
- [ ] Número de WhatsApp, Instagram, TikTok, Facebook, YouTube
- [ ] Ciudad(es) donde trabaja y si viaja a otras provincias
- [ ] Biografía y datos de los músicos
- [ ] Repertorio por estilo
- [ ] Testimonios reales (nombre, evento, foto si hay)
- [ ] Datos de clases: instrumentos, precios, modalidad presencial o virtual
- [ ] Brochure en PDF (opcional, se puede generar después)
