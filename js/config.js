/* ============================================================
   CONFIGURACIÓN DEL SITIO — Nutrióloga Spa Wellness
   Único archivo de datos. Al cambiar algo aquí, la página se
   actualiza sola: no hace falta editar el HTML.
   ============================================================ */
window.SITIO = {
  /* ---------- Estado de publicación ---------- */
  // false = versión privada de revisión (muestra la franja «Versión de revisión»).
  // Cambiar a true solo con autorización expresa de la clienta y la documentación confirmada.
  publicado: false,

  // Galería de antes y después: NO forma parte de este sitio. Las fotografías de pacientes
  // están fuera de la carpeta pública (material-privado-no-publicar/) hasta confirmar
  // consentimientos, requisitos sanitarios y publicitarios, y la autorización de la clienta.

  /* ---------- Contacto ---------- */
  whatsapp: "525575437372", // código de país + número, sin "+" ni espacios
  mensaje: "Hola, me gustaría recibir información y conocer la disponibilidad para agendar una cita.",
  facebook: "https://www.facebook.com/NutriologaSpaWellness",

  /* ---------- Mapa ---------- */
  // Enlace oficial del establecimiento en Google Maps (proporcionado por la clienta el 1/dic/2026)
  mapaEnlace: "https://www.google.com/maps/place/Nutriologa+%26+Spa+Wellness/@19.7880395,-99.0564294,21z/data=!4m6!3m5!1s0x85d18db4606293eb:0xeb127fb17d99f7b2!8m2!3d19.7880702!4d-99.056231!16s%2Fg%2F11n__y0pv5?hl=es",
  // Mapa insertado: usa las coordenadas exactas del lugar que vienen en el enlace oficial (19.7880702, -99.056231).
  // Opcional: reemplazar por el valor src="..." de Google Maps > Compartir > Insertar un mapa.
  mapaInsertar: "https://maps.google.com/maps?q=19.7880702,-99.056231&z=18&hl=es&output=embed",

  /* ---------- Fotografías (carpeta img/fotos/) ----------
     false          = espacio provisional (nunca una imagen rota)
     "ilustrativa"  = imagen ilustrativa generada con IA: muestra la leyenda «Imagen ilustrativa»
     true           = fotografía real del negocio (sin leyenda)
     Al recibir una fotografía real, reemplaza el archivo con el mismo nombre y cambia el valor a true. */
  fotos: {
    "consulta-nutricional": "ilustrativa",
    "constelaciones-familiares": "ilustrativa",
    "terapia-quirofisica": "ilustrativa",
    "tratamientos-faciales": "ilustrativa",
    "tratamientos-corporales": "ilustrativa",
    "masajes": "ilustrativa",
    "encuentros-emocionales": "ilustrativa",
    "especialista": true               // fotografía real enviada por la clienta (la portada usa img/fotos/especialista-portada.webp)
  }
};
