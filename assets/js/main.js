/* =========================================================
   Avícola Liniers — lógica del sitio
   No hace falta editar este archivo: los datos están en
   config.js y products.js
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var CATS = window.CATEGORIAS || [];
  var PRODS = window.PRODUCTOS || [];
  var BRANDS = window.MARCAS || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Utilidades ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function waLink(text) {
    var num = String(CFG.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + num + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  // Todos los botones de WhatsApp mandan el mismo mensaje
  function generalMessage() {
    return CFG.mensajeGeneral || "¡Hola! Quiero hacer un pedido.";
  }

  /* ---------- Datos del negocio en la página ---------- */
  function applyConfig() {
    // Cada botón puede tener su propio mensaje con data-wa-msg; si no, usa el general
    $$("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa-msg") || generalMessage()); });

    var d = CFG.direccion || {};
    var corta = [d.calle, d.barrio].filter(Boolean).join(", ");
    $$('[data-cfg="direccion-corta"]').forEach(function (el) { el.textContent = corta; });
    $$('[data-cfg="direccion"]').forEach(function (el) {
      el.innerHTML = esc(d.calle || "") + "<br>" + esc([d.barrio, d.ciudad].filter(Boolean).join(", "));
    });
    var ref = $('[data-cfg="referencia"]');
    if (ref && d.referencia) { ref.textContent = d.referencia; ref.hidden = false; }

    var query = [d.calle, d.barrio, d.ciudad, d.pais].filter(Boolean).join(", ");
    var map = $("#mapFrame");
    if (map) map.src = "https://maps.google.com/maps?q=" + encodeURIComponent(query) + "&z=18&output=embed";
    var mapLink = $("#mapLink");
    if (mapLink) mapLink.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
    var dir = $("#directionsBtn");
    if (dir) dir.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(query);

    var tel = $('[data-cfg="tel"]');
    if (tel && CFG.whatsapp) {
      tel.href = "tel:+" + String(CFG.whatsapp).replace(/\D/g, "");
      tel.textContent = CFG.telefonoVisible || CFG.whatsapp;
    }

    // Horarios
    var hours = $("#hoursList");
    if (hours && CFG.horarios && CFG.horarios.length) {
      hours.innerHTML = "<dl>" + CFG.horarios.map(function (h) {
        return "<div><dt>" + esc(h.dias) + "</dt><dd>" + esc(h.horas) + "</dd></div>";
      }).join("") + "</dl>";
    }

    // Redes
    var icons = { instagram: ["i-ig", "Instagram"], facebook: ["i-fb", "Facebook"], tiktok: ["i-tt", "TikTok"] };
    var socials = $("#socials");
    var redes = CFG.redes || {};
    var items = Object.keys(icons).filter(function (k) { return redes[k]; }).map(function (k) {
      return '<li><a href="' + esc(redes[k]) + '" target="_blank" rel="noopener" aria-label="' + icons[k][1] +
        '"><svg class="icon" aria-hidden="true"><use href="#' + icons[k][0] + '"/></svg><span>' + icons[k][1] + "</span></a></li>";
    });
    if (socials && items.length) { socials.innerHTML = items.join(""); socials.hidden = false; }

    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Fotos ---------- */
  // Arma la URL con tamaño si es de Unsplash; si es ruta local la deja igual.
  function photoURL(src, w, h) {
    if (!src) return "";
    if (src.indexOf("images.unsplash.com") === -1) return src;
    return src.split("?")[0] + "?auto=format&fit=crop&w=" + w + "&h=" + h + "&q=70";
  }

  // Fotos de ambiente (portada y "nosotros"): si no cargan, queda el fondo de color.
  function applyPhotos() {
    var fotos = CFG.fotos || {};
    $$("[data-photo]").forEach(function (el) {
      var src = photoURL(fotos[el.getAttribute("data-photo")], 900, 900);
      if (!src) { el.classList.add("no-photo"); return; }
      var img = new Image();
      img.onload = function () { el.style.backgroundImage = 'url("' + src + '")'; el.classList.add("has-photo"); };
      img.onerror = function () { el.classList.add("no-photo"); };
      img.src = src;
    });
  }

  /* ---------- Marcas ---------- */
  function renderBrands() {
    var list = $("#brandsList");
    if (!list) return;
    list.innerHTML = BRANDS.map(function (b, i) {
      return '<li class="brand-tile reveal" style="--d:' + i * 60 + 'ms">' + (b.logo
        ? '<img src="' + esc(b.logo) + '" alt="' + esc(b.nombre) + '" loading="lazy" height="48">'
        : "<span>" + esc(b.nombre) + "</span>") + "</li>";
    }).join("");
  }

  /* ---------- Catálogo ---------- */
  function catName(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].nombre;
    return "";
  }

  // Foto de una opción (marca/variante). Si no tiene, usa la foto general del producto.
  function optionPhoto(p, opt) {
    return (p.fotosOpciones && p.fotosOpciones[opt]) || p.foto;
  }

  function cardHTML(p, i) {
    var opts = p.opciones || [];
    var foto = opts.length ? optionPhoto(p, opts[0]) : p.foto;
    var group = "";
    if (opts.length) {
      group = '<fieldset class="opts"><legend>' + esc(p.opcionesTitulo || "Opción") + "</legend><div class=\"opts__row\">" +
        opts.map(function (o, j) {
          var id = "opt-" + p.id + "-" + j;
          return '<input type="radio" name="opt-' + esc(p.id) + '" id="' + id + '" value="' + esc(o) + '"' + (j === 0 ? " checked" : "") + ">" +
            '<label for="' + id + '">' + esc(o) + "</label>";
        }).join("") + "</div></fieldset>";
    }
    return '<article class="card reveal" data-cat="' + esc(p.categoria) + '" style="--d:' + (i % 4) * 70 + 'ms">' +
      '<div class="card__media">' +
        (p.etiqueta ? '<span class="card__tag">' + esc(p.etiqueta) + "</span>" : "") +
        (foto
          ? '<img src="' + esc(photoURL(foto, 800, 600)) + '" srcset="' + esc(photoURL(foto, 480, 360)) + ' 480w, ' + esc(photoURL(foto, 800, 600)) + ' 800w"' +
            ' sizes="(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw" data-fallback="' + esc(p.imagen || "") + '"'
          : '<img src="' + esc(p.imagen) + '" class="is-illustration"') +
        ' alt="' + esc(p.nombre) + '" loading="lazy" decoding="async" width="800" height="600">' +
      "</div>" +
      '<div class="card__body">' +
        '<p class="card__cat">' + esc(catName(p.categoria)) + (p.marca ? " · " + esc(p.marca) : "") + "</p>" +
        '<h3 class="card__title">' + esc(p.nombre) + "</h3>" +
        '<p class="card__desc">' + esc(p.descripcion) + "</p>" +
        group +
        '<a class="btn btn--red btn--block card__cta" target="_blank" rel="noopener" data-product="' + esc(p.id) + '" aria-label="Pedir ' + esc(p.nombre) + ' por WhatsApp" href="' +
          waLink(generalMessage()) + '">' +
          '<svg class="icon" aria-hidden="true"><use href="#i-wa"/></svg> Pedir por WhatsApp</a>' +
      "</div></article>";
  }

  function renderCatalog() {
    var grid = $("#productGrid");
    var filters = $("#filters");
    if (!grid || !filters) return;

    grid.innerHTML = PRODS.map(cardHTML).join("");

    // Si una foto no carga, se muestra la ilustración de respaldo
    $$("img[data-fallback]", grid).forEach(function (img) {
      function fail() {
        var fb = img.getAttribute("data-fallback");
        img.removeAttribute("data-fallback");
        img.removeAttribute("srcset");
        if (fb) { img.src = fb; img.classList.add("is-illustration"); }
      }
      img.addEventListener("error", fail, { once: true });
    });

    // Al tocar una marca/variante, la tarjeta muestra la foto de esa opción
    grid.addEventListener("change", function (e) {
      var input = e.target;
      if (!input || input.type !== "radio") return;
      var card = input.closest(".card");
      var btn = card && card.querySelector("[data-product]");
      if (!btn) return;
      var id = btn.getAttribute("data-product");
      var p = null;
      for (var k = 0; k < PRODS.length; k++) if (PRODS[k].id === id) { p = PRODS[k]; break; }
      if (!p || !p.fotosOpciones) return;
      var src = optionPhoto(p, input.value);
      var img = card.querySelector(".card__media img");
      if (!img || !src || img.getAttribute("data-current") === src) return;
      img.setAttribute("data-current", src);
      img.style.opacity = "0";
      setTimeout(function () {
        var next = new Image();
        next.onload = function () {
          img.removeAttribute("srcset");
          img.classList.remove("is-illustration");
          img.src = src;
          img.alt = p.nombre + " " + input.value;
          img.style.opacity = "1";
        };
        next.onerror = function () { img.style.opacity = "1"; };
        next.src = src;
      }, 160);
    });

    // Precarga las fotos de las demás opciones para que el cambio sea instantáneo
    window.addEventListener("load", function () {
      PRODS.forEach(function (p) {
        if (!p.fotosOpciones) return;
        Object.keys(p.fotosOpciones).forEach(function (k) { new Image().src = p.fotosOpciones[k]; });
      });
    });

    var used = CATS.filter(function (c) { return PRODS.some(function (p) { return p.categoria === c.id; }); });
    var all = [{ id: "all", nombre: "Todos" }].concat(used);
    filters.innerHTML = all.map(function (c, i) {
      return '<button type="button" role="tab" class="filter" data-filter="' + esc(c.id) + '" aria-selected="' + (i === 0) + '">' + esc(c.nombre) + "</button>";
    }).join("");

    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      $$(".filter", filters).forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
      $$(".card", grid).forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat") === f;
        card.hidden = !show;
        if (show) { card.classList.remove("is-in"); void card.offsetWidth; card.classList.add("is-in"); }
      });
    });
  }

  /* ---------- Menú móvil y header ---------- */
  function initNav() {
    var header = $("#header");
    var toggle = $("#menuToggle");
    var nav = $("#nav");

    function close() {
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    }
    toggle.addEventListener("click", function () {
      var open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", close); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 12); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Resalta la sección activa
    if ("IntersectionObserver" in window) {
      var links = $$(".nav__link");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("main section[id]").forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- Animaciones de aparición ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  applyConfig();
  applyPhotos();
  renderBrands();
  renderCatalog();
  initNav();
  document.documentElement.classList.add("js");
  initReveal();
})();
