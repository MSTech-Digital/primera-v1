# Nutrióloga Spa Wellness: proyecto completo para revisión de la clienta

Sitio en HTML5, CSS3 y JavaScript puro: sin frameworks, backend, bases de datos ni formularios. Para verlo en una computadora basta con abrir `index.html` en el navegador.

## Contenido

| Apartado | Detalle |
|---|---|
| Inicio | Título «Nutrición, salud y bienestar integral», fotografía de Nat, botones para agendar y ver servicios, precios principales y horario |
| Servicios | Consulta nutricional ($250), constelaciones familiares ($500), terapia quirofísica ($250), tratamientos faciales, tratamientos corporales, masajes y encuentros espirituales y emocionales. Cada servicio tiene su imagen, sus ventanas de detalles y sus botones de WhatsApp con mensaje propio |
| Conoce a tu especialista | Fotografía, nombre, cédula profesional 9403899 con enlace al registro de la SEP y botón para agendar |
| Formación académica y capacitación profesional | Licenciatura en Nutrición (UAEH, 2015) y 7 cursos, talleres y diplomados. Las 8 imágenes de documentos se abren a tamaño completo |
| Galería de resultados | 8 casos con comparador de antes y después, filtros por vista, visor ampliado y aclaración de que los resultados pueden variar |
| Modalidades, información para pacientes y preguntas frecuentes | Tabla de modalidades, pestañas (cómo agendar, horarios y encuentros grupales) y preguntas desplegables |
| Ubicación y contacto | Dirección, horarios, mapa de Google Maps con el enlace oficial, WhatsApp 55 7543 7372 y Facebook |
| Legales | Aviso de privacidad, términos y condiciones, e información profesional y sanitaria |
| Pie | © Nutrióloga Spa Wellness. Desarrollado por MSTech Digital (enlazado) |

## Imágenes

- `img/fotos/`: fotografía de la especialista (portada y sección) y las 7 imágenes de servicios, todas con la leyenda «Imagen ilustrativa».
- `img/diplomas/`: los 8 documentos en tamaño completo y en miniatura, con la fotografía, las firmas y los datos de terceros ocultos.
- `img/resultados/`: los 8 casos de antes y después.

## Privacidad y acceso

El sitio contiene fotografías de pacientes. Por eso solo debe alojarse en internet con contraseña real en el servidor; `noindex` o JavaScript no protegen nada.

El archivo `.htaccess` ya exige usuario y contraseña para todas las páginas e imágenes. En Hostinger:

1. Crea el usuario y la contraseña en hPanel > Avanzado > *Directorios protegidos con contraseña*, o con `htpasswd`. El archivo `.htpasswd` debe quedar fuera de `public_html`.
2. Escribe la ruta de ese archivo en la línea `AuthUserFile` del `.htaccess`.
3. Sube el contenido de esta carpeta a un subdominio de revisión.

Mientras la ruta no sea válida, el servidor no muestra nada. Este método de protección se probó en Apache: sin credenciales, las páginas y las imágenes responden 401, y con las credenciales correctas responden 200.

Si se aloja en Vercel, primero hay que activar Project Settings > Deployment Protection, porque Vercel no lee el `.htaccess`.

## Datos editables

`js/config.js` concentra WhatsApp, Facebook, el mapa y las fotografías. El texto de cada sección está en `index.html`.
