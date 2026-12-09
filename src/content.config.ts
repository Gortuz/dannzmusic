import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Crédito opcional del fotógrafo: si no se llena, no se muestra nada.
const credito = {
  fotografo: z.string().optional(),
  fotografoUrl: z.string().url().optional(),
};

// Datos generales del sitio: contacto, redes y navegación.
const sitio = defineCollection({
  loader: file('src/content/sitio.json'),
  schema: z.object({
    nombre: z.string(),
    subtitulo: z.string(),
    // Título de la pestaña y de Google para la página de inicio (~60 caracteres)
    tituloSeo: z.string(),
    // Descripción para Google y al compartir el enlace (~155 caracteres)
    descripcion: z.string(),
    // Teléfono en formato internacional, para los datos estructurados
    telefono: z.string().default(''),
    ciudad: z.string().default(''),
    // Solo dígitos, con código de país. Ej: 593999999999
    whatsapp: z.string().default(''),
    mensajeCotizar: z.string(),
    mensajeClases: z.string(),
    redes: z.object({
      instagram: z.string().default(''),
      tiktok: z.string().default(''),
      facebook: z.string().default(''),
      youtube: z.string().default(''),
    }),
    navegacion: z.array(z.object({ texto: z.string(), href: z.string() })),
    // Opciones del formulario de cotización
    tiposEvento: z.array(z.string()),
    // Nota visible bajo los paquetes
    notaPrecios: z.string(),
    // Ruta del brochure en /public (p. ej. "/brochure-dannz.pdf"). Vacío = no se muestra.
    brochure: z.string().default(''),
  }),
});

// Portada (Inicio): un solo archivo, src/content/portada.md
// Carrusel: cada diapositiva es una foto con "DANNZ" gigante encima.
const portada = defineCollection({
  loader: glob({ pattern: 'portada.md', base: 'src/content' }),
  schema: ({ image }) =>
    z.object({
      antetitulo: z.string(),
      titulo: z.string(),
      descripcion: z.string().optional(),
      // Línea pequeña bajo la descripción, p. ej. "Quito · Ecuador"
      ubicacion: z.string().optional(),
      botonPrincipal: z.object({ texto: z.string(), href: z.string() }),
      botonSecundario: z.object({ texto: z.string(), href: z.string() }).optional(),
      // Segundos entre diapositivas
      intervalo: z.number().default(7),
      // "DANNZ" queda fijo mientras cambian las fotos.
      // Altura de su centro, en % de la portada (escritorio / celular)
      alturaLetras: z.number().default(36),
      alturaLetrasMovil: z.number().default(30),
      diapositivas: z
        .array(
          z.object({
            foto: image(),
            fotoAlt: z.string(),
            // Encuadre (CSS object-position), p. ej. "50% 30%"
            encuadre: z.string().default('center'),
            encuadreMovil: z.string().optional(),
            ...credito,
          }),
        )
        .min(1),
    }),
});

// Servicios: un archivo .md por servicio en src/content/servicios/
const servicios = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/servicios' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      orden: z.number(),
      descripcion: z.string(),
      foto: image().optional(),
      fotoAlt: z.string().default(''),
      fotoEncuadre: z.string().default('center'),
      ...credito,
    }),
});

// Paquetes: un archivo .md por paquete en src/content/paquetes/
const paquetes = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/paquetes' }),
  schema: z.object({
    nombre: z.string(),
    orden: z.number(),
    // Se muestra como "desde $X"
    precioDesde: z.number(),
    duracion: z.string(),
    descripcion: z.string(),
    incluye: z.array(z.string()),
  }),
});

// Galería de fotos: src/content/galeria.json (ordenadas por "orden")
const galeria = defineCollection({
  loader: file('src/content/galeria.json'),
  schema: ({ image }) =>
    z.object({
      foto: image(),
      alt: z.string(),
      orden: z.number().default(99),
      ...credito,
    }),
});

// Videos cortos: archivos en /public/videos, póster en src/assets/videos
// Para videos de YouTube, usar "youtube" con el ID del video en lugar de "archivo".
const videos = defineCollection({
  loader: file('src/content/videos.json'),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      momento: z.string(),
      archivo: z.string().optional(),
      youtube: z.string().optional(),
      poster: image(),
      orden: z.number().default(99),
    }),
});

// Nosotros: un solo archivo, src/content/nosotros.md (el cuerpo es la biografía)
const nosotros = defineCollection({
  loader: glob({ pattern: 'nosotros.md', base: 'src/content' }),
  schema: ({ image }) =>
    z.object({
      antetitulo: z.string(),
      titulo: z.string(),
      foto: image(),
      fotoAlt: z.string(),
      instrumentos: z.array(z.string()),
      ...credito,
    }),
});

// Repertorio: un archivo .md por grupo en src/content/repertorio/
const repertorio = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/repertorio' }),
  schema: z.object({
    titulo: z.string(),
    orden: z.number(),
    descripcion: z.string(),
    canciones: z.array(z.string()),
  }),
});

// Bandas de foto a pantalla completa entre secciones: src/content/bandas/
const bandas = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/bandas' }),
  schema: ({ image }) =>
    z.object({
      frase: z.string(),
      firma: z.string().optional(),
      foto: image(),
      fotoAlt: z.string(),
      encuadre: z.string().default('center'),
      ...credito,
    }),
});

export const collections = { sitio, portada, servicios, paquetes, galeria, videos, nosotros, repertorio, bandas };
