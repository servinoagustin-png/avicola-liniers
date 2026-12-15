/* =========================================================
   CONFIGURACIÓN DEL NEGOCIO — Avícola Liniers
   ---------------------------------------------------------
   Editá SOLO este archivo para cambiar los datos del local.
   Los campos vacíos ("") se ocultan o muestran un aviso
   hasta que los completes.
   ========================================================= */

window.SITE_CONFIG = {
  nombre: "Avícola Liniers",

  /* WhatsApp Business
     Formato internacional SIN +, espacios ni guiones.
     Argentina móvil: 54 + 9 + código de área (11) + número.
     11 5635-9154  ->  5491156359154 */
  whatsapp: "5491156359154",

  // Número para mostrar en pantalla
  telefonoVisible: "11 5635-9154",

  // Link corto de WhatsApp que ya usa el negocio (opcional)
  whatsappLinkCorto: "https://w.app/nudryu",

  // Mensaje que mandan TODOS los botones de WhatsApp del sitio
  mensajeGeneral: "¡Hola Avícola Liniers! Quiero hacer un pedido.",

  direccion: {
    calle: "Av. Rivadavia 11091",
    barrio: "Liniers",
    ciudad: "Ciudad Autónoma de Buenos Aires",
    pais: "Argentina",
    referencia: "" // Ej: "Frente a la estación Liniers"  (opcional)
  },

  /* Horarios de atención: COMPLETAR.
     Mientras esté vacío se muestra "Consultá horarios por WhatsApp".
     Ejemplo:
     horarios: [
       { dias: "Lunes a viernes", horas: "8:00 a 13:00 y 16:00 a 20:00" },
       { dias: "Sábados",         horas: "8:00 a 14:00" },
       { dias: "Domingos",        horas: "Cerrado" }
     ], */
  horarios: [
    { dias: "Horario", horas: "6:00 a 13:00 hs" }
  ],

  /* Fotos de ambiente (Unsplash, licencia libre).
     Reemplazalas por fotos del local cuando las tengas. */
  fotos: {
    portada1: "https://images.unsplash.com/photo-1788096787729-b19085a8f131",
    portada2: "https://images.unsplash.com/photo-1516448620398-c5f44bf9f441",
    nosotros: "https://images.unsplash.com/photo-1788096787023-6468b123642c"
  },

  /* Redes sociales: COMPLETAR con las URL completas.
     Las que queden vacías no se muestran. */
  redes: {
    instagram: "",
    facebook: "",
    tiktok: ""
  }
};
