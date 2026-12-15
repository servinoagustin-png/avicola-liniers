/* =========================================================
   CATÁLOGO — Avícola Liniers
   ---------------------------------------------------------
   • Para agregar un producto: copiá un bloque { ... } y editá.
   • "categoria" debe coincidir con un "id" de CATEGORIAS.
   • "foto": foto real del producto. Puede ser una URL o una ruta
     local (ej: "assets/img/productos/supremas.webp", 800x600 px).
     Las fotos están en assets/img/productos/ (800x600, .webp).
   • "imagen": ilustración de respaldo si la foto no carga.
   • "opciones": marcas o variantes disponibles (solo informativas).
     El mensaje de WhatsApp es el mismo para todos los productos.
   • "fotosOpciones" (opcional): una foto distinta para cada opción. Al tocar
     la marca, la tarjeta cambia a su foto. La clave debe ser igual al texto
     de la opción. Si una opción no está, se usa "foto".
   • "etiqueta" (opcional): texto corto destacado sobre la foto.
   • No hay precios: los pedidos se coordinan por WhatsApp.
   ========================================================= */

window.CATEGORIAS = [
  { id: "pollo",       nombre: "Pollo fresco" },
  { id: "huevos",      nombre: "Huevos" },
  { id: "cerdo",       nombre: "Cerdo" },
  { id: "panificados", nombre: "Panificados" },
  { id: "congelados",  nombre: "Congelados" }
];

/* Marcas con las que trabaja el local.
   "logo": ruta al logo oficial (ej: "assets/img/marcas/soychu.png").
   Si está vacío, se muestra el nombre en texto. */
window.MARCAS = [
  { nombre: "Premium",      logo: "" },
  { nombre: "Soychu",       logo: "" },
  { nombre: "Óptimo",       logo: "" },
  { nombre: "Sol de Campo", logo: "" },
  { nombre: "McCain",       logo: "" },
  { nombre: "Tres Arroyos", logo: "" },
  { nombre: "San Diego",    logo: "" },
  { nombre: "Don Edgardo",  logo: "" }
];

window.PRODUCTOS = [
  {
    id: "supremas",
    categoria: "pollo",
    nombre: "Supremas frescas",
    descripcion: "Pechuga de pollo fresca, lista para milanesas, a la plancha o al horno.",
    foto: "assets/img/productos/supremas.webp",
    imagen: "assets/img/productos/supremas.svg",
    etiqueta: "Más pedido",
    opcionesTitulo: "Marca",
    opciones: ["Premium", "Soychu", "Óptimo"],
    fotosOpciones: {
      "Premium": "assets/img/productos/supremas.webp",
      "Soychu":  "assets/img/productos/supremas-soychu.webp",
      "Óptimo":  "assets/img/productos/supremas-optimo.webp"
    }
  },
  {
    id: "pata-muslo",
    categoria: "pollo",
    nombre: "Pata y muslo frescos",
    descripcion: "El corte más jugoso del pollo, ideal para horno, parrilla o guisos.",
    foto: "assets/img/productos/pata-muslo.webp",
    imagen: "assets/img/productos/pata-muslo.svg",
    opcionesTitulo: "Marca",
    opciones: ["Premium", "Soychu"],
    fotosOpciones: {
      "Premium": "assets/img/productos/pata-muslo.webp",
      "Soychu":  "assets/img/productos/pata-muslo-soychu.webp"
    }
  },
  {
    id: "pollo-cajon",
    categoria: "pollo",
    nombre: "Pollos por cajón",
    descripcion: "Pollos enteros frescos, por cajón.",
    foto: "assets/img/productos/pollo-cajon.webp",
    imagen: "assets/img/productos/pollo-cajon.svg",
    opcionesTitulo: "Marca",
    opciones: ["San Diego", "Don Edgardo"],
    fotosOpciones: {
      "San Diego":   "assets/img/productos/pollo-cajon.webp",
      "Don Edgardo": "assets/img/productos/pollo-cajon.webp"
    }
  },
  {
    id: "garritas",
    categoria: "pollo",
    nombre: "Garritas de pollo",
    descripcion: "Garritas de pollo para caldos, sopas y preparaciones caseras.",
    foto: "assets/img/productos/garritas.webp",
    imagen: "assets/img/productos/garritas.svg",
    opciones: []
  },
  {
    id: "huevos",
    categoria: "huevos",
    nombre: "Huevos directos de granja",
    descripcion: "Huevos grandes y medianos, directos de granja.",
    foto: "assets/img/productos/huevos.webp",
    imagen: "assets/img/productos/huevos.svg",
    opcionesTitulo: "Tamaño",
    opciones: ["Grandes (B1)", "Medianos (B2)"]
  },
  {
    id: "bondiola",
    categoria: "cerdo",
    nombre: "Bondiola de cerdo congelada",
    descripcion: "Bondiola de cerdo congelada, por caja.",
    foto: "assets/img/productos/bondiola.webp",
    imagen: "assets/img/productos/bondiola.svg",
    etiqueta: "Por caja",
    opciones: []
  },
  {
    id: "panificado",
    categoria: "panificados",
    nombre: "Pan rallado y rebozador",
    descripcion: "Panificados Sol de Campo para empanar milanesas y supremas.",
    foto: "assets/img/productos/panificado.webp",
    imagen: "assets/img/productos/panificado.svg",
    marca: "Sol de Campo",
    opcionesTitulo: "Producto",
    opciones: ["Pan rallado", "Rebozador"],
    fotosOpciones: {
      "Pan rallado": "assets/img/productos/pan-rallado.webp",
      "Rebozador":   "assets/img/productos/rebozador.webp"
    }
  },
  {
    id: "congelados",
    categoria: "congelados",
    nombre: "Congelados",
    descripcion: "Línea de congelados McCain y Tres Arroyos. Consultanos qué productos hay disponibles.",
    foto: "assets/img/productos/congelados.webp",
    imagen: "assets/img/productos/congelados.svg",
    opcionesTitulo: "Marca",
    opciones: ["McCain", "Tres Arroyos"],
    fotosOpciones: {
      "McCain":       "assets/img/productos/congelados.webp",
      "Tres Arroyos": "assets/img/productos/congelados-tres-arroyos.webp"
    }
  }
];
