// Worker de DANNZ: el sitio es estático (carpeta dist). Este código solo atiende /videos/*
// para responder pedidos por trozos (Range → 206), que Safari en iPhone necesita para reproducir video.

export default {
  async fetch(request, env) {
    const respuesta = await env.ASSETS.fetch(request);
    const rango = request.headers.get('Range');
    if (!rango || respuesta.status !== 200) return conRangos(respuesta);

    const datos = await respuesta.arrayBuffer();
    const total = datos.byteLength;
    const m = /^bytes=(\d*)-(\d*)$/.exec(rango.trim());
    if (!m || (m[1] === '' && m[2] === '')) return rangoInvalido(total);

    let inicio, fin;
    if (m[1] === '') {
      // "bytes=-N": los últimos N bytes
      inicio = Math.max(0, total - Number(m[2]));
      fin = total - 1;
    } else {
      inicio = Number(m[1]);
      fin = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1);
    }
    if (inicio > fin || inicio >= total) return rangoInvalido(total);

    const cabeceras = new Headers(respuesta.headers);
    cabeceras.set('Accept-Ranges', 'bytes');
    cabeceras.set('Content-Range', `bytes ${inicio}-${fin}/${total}`);
    cabeceras.set('Content-Length', String(fin - inicio + 1));
    return new Response(request.method === 'HEAD' ? null : datos.slice(inicio, fin + 1), { status: 206, headers: cabeceras });
  },
};

function conRangos(respuesta) {
  const cabeceras = new Headers(respuesta.headers);
  cabeceras.set('Accept-Ranges', 'bytes');
  return new Response(respuesta.body, { status: respuesta.status, headers: cabeceras });
}

function rangoInvalido(total) {
  return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
}
