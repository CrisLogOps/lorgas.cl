/**
 * LORGAS (lorgas.cl) — Script Modular Principal
 * 1. Carga segura de Header y Footer modulares
 * 2. Catálogo en cascada (Área -> Subcategoría) y selección desde tarjetas
 * 3. Registro automático en Webhook n8n + apertura directa de WhatsApp con detalle completo
 * 4. Parallax scroll-driven fallback y botón flotante "Volver arriba"
 */

const LORGAS_CONFIG = {
  whatsappNumber: "56920849193",
  webhookUrl: "https://n8n.zbits.cl/webhook/lorgas-cotizacion",
};

const SERVICIOS_POR_AREA = {
  sanitaria: {
    label: "Instalaciones Sanitarias y Gasfitería",
    subcategorias: [
      "Gasfitería integral y reparación de fugas",
      "Alcantarillado y redes de evacuación",
      "Mantenciones sanitarias preventivas y correctivas",
      "Instalaciones de redes de agua potable y desagüe",
      "Destapes de ductos, cámaras y desagües",
      "Artefactos sanitarios (instalación y recambio)",
      "Riego automático (programadores, válvulas y aspersores)",
      "Jardines (habilitación hidráulica y mantención)",
    ],
  },
  electricidad: {
    label: "Servicios Eléctricos",
    subcategorias: [
      "Reparación de cortocircuitos, fallas de fase y reposición de suministros",
      "Instalación y cambio de enchufes, interruptores y protecciones",
      "Montaje de luminarias, focos LED, proyectos y circuitos dedicados",
      "Mantención preventiva y revisión de tableros (comercios/oficinas)",
    ],
  },
  obras: {
    label: "Obras Menores y Seguridad",
    subcategorias: [
      "Ampliaciones estructurales y habilitación de espacios",
      "Cobertizos metálicos, en madera y terrazas techadas",
      "Pisos y pavimentos (radieres, cerámicas, porcelanatos)",
      "Pinturas interiores, exteriores y fachadas comerciales",
      "Piscinas (construcción, reparación y equipamiento hidráulico)",
      "Rejas y cierres perimetrales para hogares y empresas",
      "Cámaras de seguridad (instalación y configuración CCTV)",
    ],
  },
};

// 1. Carga de componentes modulares (header y footer)
async function loadModularComponent(containerId, filePath) {
  const container = document.getElementById(containerId);
  if (!container) return;
  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    container.innerHTML = await response.text();
  } catch (err) {
    console.warn(`No se pudo cargar componente ${filePath}:`, err);
  }
}

// 2. Poblar subcategorías según el área elegida
function populateSubcategorias(areaKey, selectedSubcategoria = null) {
  const subSelect = document.getElementById("subcategoria");
  const areaData = SERVICIOS_POR_AREA[areaKey];
  if (!subSelect || !areaData) return;

  subSelect.innerHTML = "";
  areaData.subcategorias.forEach((item) => {
    const option = document.createElement("option");
    option.value = item;
    option.textContent = item;
    if (selectedSubcategoria && item === selectedSubcategoria) {
      option.selected = true;
    }
    subSelect.appendChild(option);
  });
}

// 3. Selección interactiva desde cualquier tarjeta o ítem en #servicios
function initServiceCardTriggers() {
  const areaSelect = document.getElementById("areaServicio");
  const detalleInput = document.getElementById("detalle");
  const leadCard = document.getElementById("cotizar");
  const nombreInput = document.getElementById("nombre");

  const triggers = document.querySelectorAll("[data-area]");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const areaKey = btn.getAttribute("data-area");
      const subItem = btn.getAttribute("data-sub");
      if (!areaKey || !SERVICIOS_POR_AREA[areaKey]) return;

      if (areaSelect) {
        areaSelect.value = areaKey;
        populateSubcategorias(areaKey, subItem);
      }

      if (detalleInput && subItem) {
        const prefix = `Solicitud de cotización para: ${subItem}. `;
        if (!detalleInput.value.trim() || detalleInput.value.startsWith("Solicitud de cotización para:")) {
          detalleInput.value = prefix;
        }
      }

      if (leadCard) {
        leadCard.scrollIntoView({ behavior: "smooth", block: "center" });
        leadCard.classList.add("is-highlighted");
        setTimeout(() => leadCard.classList.remove("is-highlighted"), 2000);
      }

      if (nombreInput) {
        setTimeout(() => nombreInput.focus({ preventScroll: true }), 400);
      }
    });
  });
}

// 4. Envío del formulario: Registro en n8n + apertura directa de WhatsApp
function initLeadForm() {
  const form = document.getElementById("leadForm");
  const areaSelect = document.getElementById("areaServicio");
  const btnSubmit = document.getElementById("btnSubmit");
  const feedback = document.getElementById("formFeedback");

  if (!form || !areaSelect) return;

  // Inicializa subcategorías por defecto
  populateSubcategorias(areaSelect.value);

  areaSelect.addEventListener("change", () => {
    populateSubcategorias(areaSelect.value);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const tipoCliente = document.getElementById("tipoCliente")?.value || "";
    const telefono = document.getElementById("telefono")?.value.trim() || "";
    const comuna = document.getElementById("comuna")?.value || "";
    const areaKey = areaSelect.value;
    const areaNombre = SERVICIOS_POR_AREA[areaKey]?.label || areaKey;
    const subcategoria = document.getElementById("subcategoria")?.value || "";
    const detalle = document.getElementById("detalle")?.value.trim() || "";

    const payload = {
      origen: "lorgas.cl",
      fecha_registro: new Date().toISOString(),
      nombre,
      tipo_cliente: tipoCliente,
      telefono,
      comuna,
      area_servicio: areaNombre,
      subcategoria,
      detalle,
    };

    if (btnSubmit) {
      btnSubmit.disabled = true;
      btnSubmit.textContent = "Registrando y preparando WhatsApp...";
    }

    // Registro automático en n8n con timeout seguro para no frenar el paso a WhatsApp
    let registradoEnN8n = false;
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      const res = await fetch(LORGAS_CONFIG.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      registradoEnN8n = res.ok;
    } catch (err) {
      console.warn("Webhook n8n en segundo plano / timeout, continuando a WhatsApp:", err);
    }

    // Mensaje estructurado con todos los campos para envío directo a WhatsApp
    const mensajeWhatsApp = [
      "Hola *LORGAS*, solicito cotización en terreno:",
      `• *Nombre / Empresa:* ${nombre}`,
      `• *Segmento:* ${tipoCliente}`,
      `• *Teléfono contacto:* ${telefono}`,
      `• *Comuna:* ${comuna}`,
      `• *Área:* ${areaNombre}`,
      `• *Especialidad:* ${subcategoria}`,
      `• *Detalle:* ${detalle}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${LORGAS_CONFIG.whatsappNumber}?text=${encodeURIComponent(mensajeWhatsApp)}`;

    if (feedback) {
      feedback.style.display = "block";
      feedback.style.backgroundColor = "#ECFDF5";
      feedback.style.color = "#065F46";
      feedback.style.border = "1px solid #A7F3D0";
      feedback.style.padding = "0.75rem";
      feedback.style.borderRadius = "8px";
      feedback.style.marginTop = "0.85rem";
      feedback.style.fontSize = "0.85rem";
      feedback.innerHTML = registradoEnN8n
        ? `✓ Requerimiento registrado. Abriendo WhatsApp... <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:700;text-decoration:underline;">Abrir WhatsApp aquí si no se abrió automáticamente</a>.`
        : `✓ Datos preparados. Abriendo WhatsApp... <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="font-weight:700;text-decoration:underline;">Continuar a WhatsApp</a>.`;
    }

    if (btnSubmit) {
      btnSubmit.disabled = false;
      btnSubmit.textContent = "Registrar y Enviar a WhatsApp";
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

// 5. Fallback para Scroll-Driven Background en navegadores sin animation-timeline
function initScrollBgFallback() {
  const supportsScrollTimeline =
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("animation-timeline: scroll()");

  if (supportsScrollTimeline) return;

  const mediaEl = document.querySelector(".scroll-bg-media");
  if (!mediaEl) return;

  let ticking = false;
  const updateParallax = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    const translateY = -4 + progress * 8;
    const scale = 1.04 + progress * 0.1;
    mediaEl.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0) scale(${scale.toFixed(3)})`;
    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateParallax();
}

// 6. Botón Flotante "Volver arriba"
function initScrollTopButton() {
  const btn = document.getElementById("btnScrollTop");
  if (!btn) return;

  const toggleVisibility = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const shouldShow = maxScroll > 300 && scrollTop / maxScroll >= 0.55;
    btn.classList.toggle("is-visible", shouldShow);
  };

  btn.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  });

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();
}

// Inicialización general al cargar DOM
document.addEventListener("DOMContentLoaded", () => {
  loadModularComponent("site-header", "components/header.html");
  loadModularComponent("site-footer", "components/footer.html");
  initLeadForm();
  initServiceCardTriggers();
  initScrollBgFallback();
  initScrollTopButton();
});