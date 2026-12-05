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
    descripcion: z.string(),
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
  }),
});

// Portada (Inicio): un solo archivo, src/content/portada.md
const portada = defineCollection({
  loader: glob({ pattern: 'portada.md', base: 'src/content' }),
  schema: ({ image }) =>
    z.object({
      antetitulo: z.string(),
      titulo: z.string(),
      frase: z.string(),
      foto: image(),
      fotoAlt: z.string(),
      // Encuadre de la foto (CSS object-position), p. ej. "50% 30%"
      fotoEncuadre: z.string().default('center'),
      ...credito,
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

export const collections = { sitio, portada, servicios };
