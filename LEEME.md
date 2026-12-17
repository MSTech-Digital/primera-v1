# Nutrióloga Spa Wellness: proyecto completo para revisión de la clienta

Sitio en HTML5, CSS3 y JavaScript puro: sin frameworks, backend, bases de datos ni formularios. Para verlo en una computadora basta con abrir `index.html` en el navegador.

## Contenido

| Apartado | Detalle |
|---|---|
| Inicio | Título «Nutrición, salud y bienestar integral», fotografía de Nat, botones para agendar y ver servicios, precios principales y horario |
| Servicios | Consulta nutricional ($250), constelaciones familiares ($500), terapia quirofísica ($250), tratamientos faciales, tratamientos corporales, masajes y encuentros espirituales y emocionales. Cada servicio tiene su imagen, sus ventanas de detalles y sus botones de WhatsApp con mensaje propio |
| Conoce a tu especialista | Fotografía, nombre, cédula profesional 9403899 con enlace al registro de la SEP y botón para agendar |
| Formación académica y capacitación profesional | Licenciatura en Nutrición (UAEH) y 7 cursos, talleres y diplomados. Las 8 imágenes de documentos se abren a tamaño completo |
| Certificaciones y acreditaciones profesionales | 2 certificados CONOCER (EC1343 y EC1468), registro RENATPS, diplomado en Angeloterapia y seminario en Mesoterapia, Plasmagel y Rellenos Faciales. Cada uno tiene un botón «Ver documento» con un visor a pantalla completa |
| Galería de resultados | 8 casos con comparador de antes y después, filtros por vista, visor ampliado y aclaración de que los resultados pueden variar |
| Modalidades, información para pacientes y preguntas frecuentes | Tabla de modalidades, pestañas (cómo agendar, horarios y encuentros grupales) y preguntas desplegables |
| Ubicación y contacto | Dirección, horarios, mapa de Google Maps con el enlace oficial, WhatsApp 55 7543 7372 y Facebook |
| Legales | Aviso de privacidad, términos y condiciones, e información profesional y sanitaria |
| Pie | © Nutrióloga Spa Wellness. Desarrollado por MSTech Digital (enlazado) |

## Imágenes

- `img/fotos/`: fotografía de la especialista (portada y sección) y las 7 imágenes de servicios, todas con la leyenda «Imagen ilustrativa».
- `img/diplomas/`: los 8 documentos en tamaño completo y en miniatura, con la fotografía, las firmas y los datos de terceros ocultos.
- `img/certificaciones/`: los 5 documentos de certificación, sin CURP, fotografía, firmas, códigos QR ni folios.
- `docs/certificaciones/`: PDF de los 2 certificados CONOCER con los mismos datos ocultos. Se generaron a partir de la imagen ya censurada: no tienen capa de texto ni datos debajo de las zonas cubiertas.
- `img/resultados/`: los 8 casos de antes y después.

## Privacidad y acceso

El sitio contiene fotografías de pacientes. Por eso solo debe alojarse en internet con contraseña real en el servidor; `noindex` o JavaScript no protegen nada.

El archivo `.htaccess` ya exige usuario y contraseña para todas las páginas e imágenes. En Hostinger:

1. Crea el usuario y la contraseña en hPanel > Avanzado > *Directorios protegidos con contraseña*, o con `htpasswd`. El archivo `.htpasswd` debe quedar fuera de `public_html`.
2. Escribe la ruta de ese archivo en la línea `AuthUserFile` del `.htaccess`.
3. Sube el contenido de esta carpeta a un subdominio de revisión.

Mientras la ruta no sea válida, el servidor no muestra nada. Este método de protección se probó en Apache: sin credenciales, las páginas y las imágenes responden 401, y con las credenciales correctas responden 200.

### Vercel (autenticación incluida)

Vercel no lee el `.htaccess`. Por eso el proyecto incluye `middleware.js`, que pide usuario y contraseña en **todas** las rutas, incluidas las imágenes de pacientes y documentos. Para activarlo:

1. En Vercel > Project > Settings > Environment Variables, crea `REVISION_USUARIO` y `REVISION_CLAVE` para Production y Preview.
2. Vuelve a desplegar el proyecto (sube la carpeta completa; `package.json` instala `@vercel/functions`).
3. Abre el sitio en una ventana de incógnito: debe pedir usuario y contraseña. Prueba también una imagen directa, por ejemplo `/img/resultados/caso-1-antes.webp`.

Si las variables no existen, el sitio responde 503 y no muestra nada (falla cerrado).

## Datos editables

`js/config.js` concentra WhatsApp, Facebook, el mapa y las fotografías. El texto de cada sección está en `index.html`.

## Historial de cambios

**15 de diciembre de 2026 (cambios solicitados por la clienta)**
- Encuentros espirituales y emocionales: nuevos temas en la ventana de información.
- Modalidades: consulta nutricional en línea «Sí aplica»; encuentros «No aplica» en presencial y en línea, grupal «En fechas específicas».
- Sobre mí: Licenciatura en Nutrición, UAEH, 2014.
- Nueva sección «Certificaciones y acreditaciones profesionales» con visor de documentos.
- Autenticación para Vercel (`middleware.js`).

**17 de diciembre de 2026 (cambios finales)**
- Licenciatura en Nutrición (UAEH): egreso 2014 y titulación 2015, tanto en «Sobre mí» como en «Formación académica».
- Publicación autorizada de certificaciones: se agregaron los PDF censurados de los 2 certificados CONOCER («Descargar PDF» en sus tarjetas y en el visor).
- Verificación de privacidad: OCR sin CURP ni folios en los 13 documentos y los 2 PDF publicados; sin metadatos EXIF/XMP; ningún archivo del proyecto es copia de un original. Los originales sin censurar no forman parte del proyecto.

## Despliegues anteriores en Vercel

Vercel conserva las versiones anteriores con su propia dirección (por ejemplo, `proyecto-abc123.vercel.app`). Las versiones publicadas antes del `middleware.js` **no tienen contraseña**, aunque se despliegue esta. Para cerrarlas:
- activa Project > Settings > Deployment Protection (Vercel Authentication) para todas las implementaciones, o
- elimina esas implementaciones anteriores en la pestaña Deployments.
