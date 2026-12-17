/**
 * Nutrióloga Spa Wellness — autenticación para la versión de revisión en Vercel.
 *
 * Vercel ignora .htaccess. Este Routing Middleware exige usuario y contraseña
 * (HTTP Basic) en TODAS las rutas: páginas, CSS, JavaScript e imágenes,
 * incluidas las fotografías de pacientes y los documentos.
 *
 * Configuración en Vercel > Project > Settings > Environment Variables:
 *   REVISION_USUARIO = usuario de revisión
 *   REVISION_CLAVE   = contraseña larga y única
 * Después de guardarlas hay que volver a desplegar.
 * Si faltan, el sitio responde 503 y no muestra nada (falla cerrado).
 */
import { next } from '@vercel/functions';

// Sin "matcher": se ejecuta en todas las solicitudes, incluidos los archivos estáticos.

function igualSeguro(a, b) {
  // Comparación en tiempo constante para no filtrar información por tiempos de respuesta
  const x = new TextEncoder().encode(String(a));
  const y = new TextEncoder().encode(String(b));
  let diferencia = x.length ^ y.length;
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) diferencia |= (x[i] || 0) ^ (y[i] || 0);
  return diferencia === 0;
}

function pedirCredenciales() {
  return new Response('Acceso restringido: versión privada de revisión.', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Revision privada - Nutriologa Spa Wellness", charset="UTF-8"',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}

export default function middleware(request) {
  const usuario = process.env.REVISION_USUARIO;
  const clave = process.env.REVISION_CLAVE;

  if (!usuario || !clave) {
    return new Response('Sitio protegido: faltan las variables REVISION_USUARIO y REVISION_CLAVE en Vercel.', {
      status: 503,
      headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const cabecera = request.headers.get('authorization') || '';
  if (!cabecera.startsWith('Basic ')) return pedirCredenciales();

  let decodificado = '';
  try {
    decodificado = new TextDecoder().decode(Uint8Array.from(atob(cabecera.slice(6).trim()), (c) => c.charCodeAt(0)));
  } catch {
    return pedirCredenciales();
  }
  const separador = decodificado.indexOf(':');
  if (separador < 0) return pedirCredenciales();
  const u = decodificado.slice(0, separador);
  const p = decodificado.slice(separador + 1);

  // Se evalúan ambas comparaciones siempre (sin cortocircuito)
  const okUsuario = igualSeguro(u, usuario);
  const okClave = igualSeguro(p, clave);
  if (!(okUsuario & okClave)) return pedirCredenciales();

  return next({
    headers: {
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'Cache-Control': 'private, no-store',
    },
  });
}
