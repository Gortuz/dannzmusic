import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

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

export const collections = { sitio };
