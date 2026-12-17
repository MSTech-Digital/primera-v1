/* Nutrióloga Spa Wellness — interacciones del sitio (JavaScript puro, sin dependencias) */
(function () {
  "use strict";
  var S = window.SITIO || {};
  var doc = document;
  var root = doc.documentElement;
  root.classList.add("js");

  /* ---------- Versión de revisión ----------
     - SITIO.publicado = false: se muestra la franja «Versión privada de revisión».
     - ?revision en la dirección: muestra además campos pendientes y marcas punteadas.
     Nada de esto es un mecanismo de seguridad: el acceso se restringe en el hosting. */
  var revision = /[?&]revision\b/.test(window.location.search);
  var franja = doc.querySelector("[data-revision]");
  var toggle = doc.querySelector("[data-toggle-marcas]");
  if (revision) doc.body.classList.add("modo-revision");
  else doc.body.classList.add("sin-marcas");
  if (franja && (revision || !S.publicado)) {
    franja.hidden = false;
    if (revision) {
      var t = franja.querySelector("[data-revision-texto]");
      if (t) t.textContent = "Modo revisión: se muestran los campos pendientes y los elementos marcados con borde punteado.";
      if (toggle) toggle.hidden = false;
    }
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var off = doc.body.classList.toggle("sin-marcas");
      toggle.setAttribute("aria-pressed", off ? "true" : "false");
      toggle.textContent = off ? "Mostrar marcas" : "Ocultar marcas";
    });
  }

  /* ---------- Fotografías: solo se cargan las marcadas como disponibles en config.js ---------- */
  var fotos = S.fotos || {};
  doc.querySelectorAll("[data-foto]").forEach(function (fig) {
    var nombre = fig.getAttribute("data-foto");
    if (fotos[nombre]) {
      var img = doc.createElement("img");
      img.src = "img/fotos/" + nombre + ".webp";
      img.alt = fig.getAttribute("data-alt") || "";
      img.loading = "lazy";
      img.decoding = "async";
      if (fig.hasAttribute("data-encuadre")) img.style.objectPosition = fig.getAttribute("data-encuadre");
      var leyenda = null;
      if (fotos[nombre] === "ilustrativa") {
        leyenda = doc.createElement("span");
        leyenda.className = "foto__leyenda";
        leyenda.textContent = "Imagen ilustrativa";
        leyenda.setAttribute("aria-hidden", "true"); // el texto ya está en el ALT
        fig.appendChild(leyenda);
        fig.classList.add("foto--ilustrativa");
      }
      img.onerror = function () { img.remove(); if (leyenda) leyenda.remove(); fig.classList.remove("foto--lista", "foto--ilustrativa"); };
      fig.insertBefore(img, fig.firstChild);
      fig.classList.add("foto--lista");
    } else if (fig.hasAttribute("data-ocultar-sin-foto") && !revision) {
      fig.hidden = true;
      var sec = fig.closest("section");
      if (sec) sec.classList.add("sin-foto");
    }
  });

  /* ---------- WhatsApp: cada botón usa su propio mensaje (atributo data-wa) ---------- */
  function waUrl(msg) {
    var n = String(S.whatsapp || "").replace(/\D/g, "");
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(msg || S.mensaje || "");
  }
  doc.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = waUrl(a.getAttribute("data-wa") || S.mensaje);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- Facebook ---------- */
  if (S.facebook) {
    doc.querySelectorAll("[data-facebook]").forEach(function (a) { a.href = S.facebook; });
  }

  /* ---------- Mapa: solo con datos oficiales en config.js ---------- */
  var enlace = (S.mapaEnlace || "").trim();
  var insertar = (S.mapaInsertar || "").trim();
  if (insertar) {
    doc.querySelectorAll("[data-mapa]").forEach(function (box) {
      var f = doc.createElement("iframe");
      f.src = insertar;
      f.title = "Mapa de la ubicación de Nutrióloga Spa Wellness";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.setAttribute("allowfullscreen", "");
      box.innerHTML = "";
      box.classList.remove("mapa--pendiente");
      box.appendChild(f);
    });
  }
  if (enlace) {
    doc.querySelectorAll("[data-mapa-link]").forEach(function (l) {
      l.href = enlace; l.target = "_blank"; l.rel = "noopener"; l.hidden = false;
    });
  }

  /* ---------- Navegación móvil ---------- */
  var btn = doc.querySelector("[data-menu-btn]");
  var menu = doc.getElementById("menu");
  function setMenu(open) {
    if (!btn || !menu) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    doc.body.classList.toggle("menu-abierto", open);
    var txt = btn.querySelector(".menu-btn__txt");
    if (txt) txt.textContent = open ? "Cerrar" : "Menú";
  }
  if (btn && menu) {
    btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && doc.body.classList.contains("menu-abierto")) { setMenu(false); btn.focus(); }
    });
    window.matchMedia("(min-width: 68em)").addEventListener("change", function () { setMenu(false); });
  }

  /* ---------- Estado al desplazar (botón flotante) ---------- */
  var ticking = false;
  function onScroll() {
    doc.body.classList.toggle("pasado-inicio", window.scrollY > window.innerHeight * 0.55);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Pestañas accesibles ---------- */
  doc.querySelectorAll("[role=tablist]").forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role=tab]"));
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", on ? "true" : "false");
        x.tabIndex = on ? 0 : -1;
        doc.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, j = null;
        if (k === "ArrowRight" || k === "ArrowDown") j = (i + 1) % tabs.length;
        if (k === "ArrowLeft" || k === "ArrowUp") j = (i - 1 + tabs.length) % tabs.length;
        if (k === "Home") j = 0;
        if (k === "End") j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
  });

  /* ---------- Preguntas frecuentes: solo una abierta ---------- */
  var faqs = doc.querySelectorAll(".faq details");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- Galería de resultados: comparador, casos y visor ---------- */
  var comp = doc.querySelector("[data-comparador]");
  if (comp) {
    var rango = comp.querySelector("input[type=range]");
    var imgAntes = comp.querySelector("[data-antes]");
    var imgDespues = comp.querySelector("[data-despues]");
    var texto = doc.querySelector("[data-caso-texto]");
    var botones = Array.prototype.slice.call(doc.querySelectorAll("[data-caso]"));
    var actual = 0;
    var ruta = "img/resultados/caso-";

    function setPos(v) { comp.style.setProperty("--pos", v + "%"); }
    rango.addEventListener("input", function () { setPos(rango.value); });

    /* Arrastre con mouse o dedo (el control deslizante queda para el teclado) */
    var arrastrando = false;
    function desdePuntero(e) {
      var r = comp.getBoundingClientRect();
      var v = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
      rango.value = Math.round(v); setPos(v);
    }
    comp.addEventListener("pointerdown", function (e) {
      arrastrando = true; comp.setPointerCapture(e.pointerId); desdePuntero(e);
    });
    comp.addEventListener("pointermove", function (e) { if (arrastrando) desdePuntero(e); });
    ["pointerup", "pointercancel"].forEach(function (t) {
      comp.addEventListener(t, function () { arrastrando = false; });
    });
    function mostrar(i) {
      actual = (i + botones.length) % botones.length;
      var b = botones[actual], n = b.getAttribute("data-caso"), t = b.getAttribute("data-texto");
      imgAntes.src = ruta + n + "-antes.webp";
      imgDespues.src = ruta + n + "-despues.webp";
      imgAntes.alt = "Caso " + n + ", antes";
      imgDespues.alt = "Caso " + n + ", después";
      texto.innerHTML = "<strong>Caso " + n + "</strong> " + t;
      botones.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      rango.value = 50; setPos(50);
    }
    botones.forEach(function (b, i) { b.addEventListener("click", function () { mostrar(i); }); });

    /* Filtros por categoría */
    var filtros = Array.prototype.slice.call(doc.querySelectorAll("[data-filtro]"));
    filtros.forEach(function (f) {
      f.addEventListener("click", function () {
        var cat = f.getAttribute("data-filtro"), primero = -1;
        filtros.forEach(function (x) { x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
        botones.forEach(function (b, i) {
          var li = b.closest("li"), ok = cat === "todos" || li.getAttribute("data-categoria") === cat;
          li.hidden = !ok;
          if (ok && primero < 0) primero = i;
        });
        if (primero >= 0) mostrar(primero);
      });
    });
    function visibles() { return botones.filter(function (b) { return !b.closest("li").hidden; }); }
    function paso(d) {
      var v = visibles(), j = v.indexOf(botones[actual]);
      mostrar(botones.indexOf(v[(j + d + v.length) % v.length]));
    }

    /* Visor ampliado (elemento <dialog> nativo: se cierra con Esc) */
    var visor = doc.querySelector("[data-visor]");
    var visorImg = visor && visor.querySelector("[data-visor-img]");
    var visorTxt = visor && visor.querySelector("[data-visor-texto]");
    function pintarVisor() {
      var b = botones[actual], n = b.getAttribute("data-caso");
      visorImg.src = ruta + n + "-par.webp";
      visorImg.alt = "Caso " + n + ": a la izquierda antes, a la derecha después";
      visorTxt.textContent = "Caso " + n + ", " + b.getAttribute("data-texto").toLowerCase() + ". Izquierda: antes. Derecha: después.";
    }
    var abrir = doc.querySelector("[data-ampliar]");
    if (visor && abrir && typeof visor.showModal === "function") {
      abrir.addEventListener("click", function () { pintarVisor(); visor.showModal(); });
      visor.querySelector("[data-visor-cerrar]").addEventListener("click", function () { visor.close(); });
      visor.querySelector("[data-visor-prev]").addEventListener("click", function () { paso(-1); pintarVisor(); });
      visor.querySelector("[data-visor-next]").addEventListener("click", function () { paso(1); pintarVisor(); });
      visor.addEventListener("click", function (e) { if (e.target === visor) visor.close(); });
      visor.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { paso(1); pintarVisor(); }
        if (e.key === "ArrowLeft") { paso(-1); pintarVisor(); }
      });
      comp.addEventListener("dblclick", function () { pintarVisor(); visor.showModal(); });
    } else if (abrir) {
      abrir.addEventListener("click", function () { window.open(ruta + botones[actual].getAttribute("data-caso") + "-par.webp", "_blank", "noopener"); });
    }
  }

  /* ---------- Ventanas modales de servicios (<dialog> nativo, accesible) ---------- */
  var origen = null;
  doc.querySelectorAll("[data-abrir-modal]").forEach(function (b) {
    b.addEventListener("click", function () {
      var m = doc.getElementById(b.getAttribute("data-abrir-modal"));
      if (!m) return;
      origen = b;
      if (typeof m.showModal === "function") { m.showModal(); } else { m.setAttribute("open", ""); }
      doc.body.classList.add("modal-abierto");
      var cerrar = m.querySelector("[data-cerrar-modal]");
      if (cerrar) cerrar.focus();
    });
  });
  doc.querySelectorAll("dialog.modal").forEach(function (m) {
    function cerrar() { if (typeof m.close === "function") m.close(); else m.removeAttribute("open"); }
    m.querySelectorAll("[data-cerrar-modal]").forEach(function (c) { c.addEventListener("click", cerrar); });
    m.addEventListener("click", function (e) { if (e.target === m) cerrar(); }); // clic fuera del contenido
    m.addEventListener("close", function () {
      doc.body.classList.remove("modal-abierto");
      if (origen) { origen.focus(); origen = null; }
    });
  });

  /* ---------- Botón flotante: se aparta si cubriría otro botón o enlace ---------- */
  var fab = doc.querySelector(".wa-flotante");
  if (fab) {
    var candidatos = Array.prototype.slice.call(doc.querySelectorAll("main a, main button, main summary, .pie a"));
    var pendiente = false;
    function revisarFab() {
      pendiente = false;
      if (!doc.body.classList.contains("pasado-inicio")) { fab.classList.remove("wa-flotante--apartado"); return; }
      var r = fab.getBoundingClientRect(), m = 8, choca = false;
      for (var i = 0; i < candidatos.length && !choca; i++) {
        var c = candidatos[i];
        if (!c.offsetParent) continue;
        var q = c.getBoundingClientRect();
        if (q.bottom < r.top - m || q.top > r.bottom + m || q.right < r.left - m || q.left > r.right + m) continue;
        choca = true;
      }
      fab.classList.toggle("wa-flotante--apartado", choca);
    }
    function programar() { if (!pendiente) { pendiente = true; window.requestAnimationFrame(revisarFab); } }
    window.addEventListener("scroll", programar, { passive: true });
    window.addEventListener("resize", programar);
    programar();
  }

  /* ---------- Visor de diplomas (copias con datos personales ocultos) ---------- */
  var visorDoc = doc.getElementById("visor-diploma");
  var docsBtn = Array.prototype.slice.call(doc.querySelectorAll("[data-diploma]"));
  if (visorDoc && docsBtn.length && typeof visorDoc.showModal === "function") {
    var docImg = visorDoc.querySelector("[data-diploma-img]");
    var docTit = visorDoc.querySelector("[data-diploma-titulo]");
    var docActual = 0, docOrigen = null;
    function pintarDoc(i) {
      docActual = (i + docsBtn.length) % docsBtn.length;
      var b = docsBtn[docActual], n = b.getAttribute("data-diploma"), t = b.getAttribute("data-titulo");
      docImg.src = "img/diplomas/" + n + ".webp";
      docImg.alt = "Copia del documento: " + t + ". Firmas, fotografía y datos de terceros ocultos.";
      docTit.textContent = t + " (" + (docActual + 1) + " de " + docsBtn.length + ")";
    }
    docsBtn.forEach(function (b, i) {
      b.addEventListener("click", function () {
        docOrigen = b; pintarDoc(i); visorDoc.showModal(); doc.body.classList.add("modal-abierto");
        visorDoc.querySelector("[data-diploma-cerrar]").focus();
      });
    });
    visorDoc.querySelector("[data-diploma-cerrar]").addEventListener("click", function () { visorDoc.close(); });
    visorDoc.querySelector("[data-diploma-prev]").addEventListener("click", function () { pintarDoc(docActual - 1); });
    visorDoc.querySelector("[data-diploma-next]").addEventListener("click", function () { pintarDoc(docActual + 1); });
    visorDoc.addEventListener("click", function (e) { if (e.target === visorDoc) visorDoc.close(); });
    visorDoc.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pintarDoc(docActual + 1);
      if (e.key === "ArrowLeft") pintarDoc(docActual - 1);
    });
    visorDoc.addEventListener("close", function () {
      doc.body.classList.remove("modal-abierto");
      if (docOrigen) { docOrigen.focus(); docOrigen = null; }
    });
  }

  /* ---------- Visor de certificaciones (copias con datos personales ocultos) ---------- */
  var visorCert = doc.getElementById("visor-certificado");
  var certBtn = Array.prototype.slice.call(doc.querySelectorAll("[data-certificado]"));
  if (visorCert && certBtn.length && typeof visorCert.showModal === "function") {
    var certImg = visorCert.querySelector("[data-doc-img]");
    var certTit = visorCert.querySelector("[data-doc-titulo]");
    var certCerrar = visorCert.querySelector("[data-doc-cerrar]");
    var certPdf = visorCert.querySelector("[data-doc-pdf]");
    var certActual = 0, certOrigen = null;
    function pintarCert(i) {
      certActual = (i + certBtn.length) % certBtn.length;
      var b = certBtn[certActual], t = b.getAttribute("data-titulo");
      certImg.src = "img/certificaciones/" + b.getAttribute("data-certificado") + ".webp";
      certImg.alt = "Copia del documento: " + t + ". Datos personales ocultos.";
      certTit.textContent = t + " (" + (certActual + 1) + " de " + certBtn.length + ")";
      var pdf = b.getAttribute("data-pdf");
      if (certPdf) { certPdf.hidden = !pdf; if (pdf) certPdf.href = pdf; }
    }
    certBtn.forEach(function (b, i) {
      b.addEventListener("click", function () {
        certOrigen = b; pintarCert(i); visorCert.showModal(); doc.body.classList.add("modal-abierto");
        certCerrar.focus();
      });
    });
    // La miniatura abre el mismo documento que su botón «Ver documento»
    doc.querySelectorAll("[data-certificado-miniatura]").forEach(function (m) {
      m.addEventListener("click", function () {
        var b = certBtn[parseInt(m.getAttribute("data-certificado-miniatura"), 10)];
        if (b) b.click();
      });
    });
    certCerrar.addEventListener("click", function () { visorCert.close(); });
    visorCert.querySelector("[data-doc-prev]").addEventListener("click", function () { pintarCert(certActual - 1); });
    visorCert.querySelector("[data-doc-next]").addEventListener("click", function () { pintarCert(certActual + 1); });
    visorCert.addEventListener("click", function (e) { if (e.target === visorCert) visorCert.close(); });
    visorCert.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pintarCert(certActual + 1);
      if (e.key === "ArrowLeft") pintarCert(certActual - 1);
    });
    visorCert.addEventListener("close", function () {
      doc.body.classList.remove("modal-abierto");
      if (certOrigen) { certOrigen.focus(); certOrigen = null; }
    });
  }

  /* ---------- Año ---------- */
  doc.querySelectorAll("[data-anio]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Entrada inicial ---------- */
  window.requestAnimationFrame(function () { root.classList.add("cargado"); });
})();
