/**
 * LORGAS (lorgas.cl) — Cargador Modular Seguro de Componentes y Gestor de Formulario
 * Compatible con GitHub Pages y Cloudflare Pages (100% estático)
 */
(function () {
  'use strict';

  // Lista blanca estricta de componentes locales permitidos (previene path traversal / SSRF)
  const ALLOWED_COMPONENTS = Object.freeze({
    'site-header': 'components/header.html',
    'site-footer': 'components/footer.html'
  });

  const N8N_WEBHOOK_URL = 'https://n8n.zbits.cl/webhook/lorgas-leads';
  const WHATSAPP_NUMBER = '56920849193';

  async function loadComponent(elementId) {
    const filePath = ALLOWED_COMPONENTS[elementId];
    const container = document.getElementById(elementId);
    if (!filePath || !container) return;

    try {
      const response = await fetch(filePath, { credentials: 'same-origin' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const htmlText = await response.text();

      // Parseo seguro en documento inerte eliminando cualquier etiqueta <script> incrustada
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlText, 'text/html');
      doc.querySelectorAll('script').forEach((s) => s.remove());

      container.replaceChildren(...doc.body.childNodes);
    } catch (error) {
      console.warn(`No se pudo cargar el componente ${filePath}:`, error);
    }
  }

  function initLeadForm() {
    const form = document.getElementById('leadForm');
    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const btn = document.getElementById('btnSubmit');
      const feedback = document.getElementById('formFeedback');
      const rawData = Object.fromEntries(new FormData(form));
      const params = new URLSearchParams(window.location.search);

      const payload = {
        marca: 'LORGAS',
        dominio: 'lorgas.cl',
        nombre: String(rawData.nombre || '').trim(),
        telefono: String(rawData.telefono || '').trim(),
        comuna: String(rawData.comuna || '').trim(),
        especialidad: String(rawData.especialidad || '').trim(),
        detalle: String(rawData.detalle || '').trim(),
        utm_source: params.get('utm_source') || 'directo',
        utm_campaign: params.get('utm_campaign') || 'web_lorgas',
        timestamp: new Date().toISOString()
      };

      btn.disabled = true;
      btn.textContent = 'Enviando requerimiento...';

      try {
        const res = await fetch(N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error('Webhook en modo espera');

        feedback.className = 'feedback-box feedback-ok';
        feedback.textContent = '¡Solicitud recibida! Un técnico de LORGAS te contactará a la brevedad.';
        form.reset();
      } catch (err) {
        const msg = encodeURIComponent(
          `Hola LORGAS, solicito cotización:\n• Nombre: ${payload.nombre}\n• Comuna: ${payload.comuna}\n• Servicio: ${payload.especialidad}\n• Detalle: ${payload.detalle}`
        );
        feedback.className = 'feedback-box feedback-warn';
        feedback.textContent = 'Redirigiendo a WhatsApp para atención inmediata...';
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Enviar Solicitud de Cotización';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', async function () {
    await Promise.all([
      loadComponent('site-header'),
      loadComponent('site-footer')
    ]);
    initLeadForm();
  });
})();

// Fallback progresivo para efecto scroll-driven en navegadores sin soporte CSS animation-timeline
(function initScrollBgFallback() {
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
    const translateY = -4 + progress * 8; // de -4% a +4%
    const scale = 1.04 + progress * 0.1;   // de 1.04 a 1.14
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
})();