import { getEntry } from 'astro:content';

export async function getSitio() {
  const entrada = await getEntry('sitio', 'general');
  if (!entrada) throw new Error('Falta src/content/sitio.json (entrada "general")');
  return entrada.data;
}

/** Enlace a WhatsApp con mensaje armado. Devuelve null si aún no hay número. */
export function enlaceWhatsApp(numero: string, mensaje: string): string | null {
  const digitos = numero.replace(/\D/g, '');
  if (!digitos) return null;
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}
