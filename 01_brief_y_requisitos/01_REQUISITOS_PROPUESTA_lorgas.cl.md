# REQUISITOS BASE PARA PROPUESTA COMERCIAL Y COTIZACIÓN (AMPLIACIÓN DE SERVICIOS)
- **Cliente / Marca:** LORGAS
- **Dominio Principal:** `lorgas.cl`
- **Fecha de Levantamiento Inicial:** 2026-12-10
- **Fecha de Actualización (Ampliación de Catálogo):** 2026-12-12
- **Estado:** `LISTO_PARA_COTIZAR_AMPLIACION`

---

## 1. Resumen Ejecutivo del Requerimiento (Actualizado)
- **Rubro Ampliado:** Servicio técnico integral en terreno para **hogares y empresas**, abarcando tres grandes áreas operativas:
  1. **Instalaciones Sanitarias y Gasfitería:** Gasfitería general, alcantarillado, mantenciones, instalaciones sanitarias, destapes, artefactos sanitarios, riego automático y jardines.
  2. **Servicios Eléctricos:** Reparación de cortocircuitos, fallas de fase y reposición de suministros; instalación y cambio de enchufes, interruptores y protecciones automáticas/diferenciales; montaje de luminarias, focos LED, proyectos y circuitos dedicados; mantención preventiva y revisión de tableros para comercios y oficinas.
  3. **Obras Menores y Seguridad:** Ampliaciones, cobertizos, pisos y pavimentos, pinturas, piscinas, rejas/cierres y cámaras de seguridad (CCTV).
- **Necesidad / Dolor Detectado:** Superar el alcance acotado inicial (solo electricidad y gasfitería básica) posicionando a **LORGAS** como un proveedor técnico integral en terreno tanto para urgencias domiciliarias como para mantenciones y proyectos de empresas, convirtiendo cada visita web en un requerimiento cotizable sin perder velocidad.
- **Segmento y Cobertura:** Hogares, comercios y empresas en **Providencia, San Miguel, Santiago y alrededores**.
- **Conversión Esperada (CTA Principal):** `+56 9 2084 9193` (Llamada directa, WhatsApp Business y formulario web conectado a webhook `n8n`).

---

## 2. Continuidad y Alineación con Activos Existentes (`index.html` — Manual de Identidad Visual v1.0)
Sin alterar la propuesta base ya aprobada en `index.html` (`02_identidad_visual_y_activos`), el desarrollo web ampliado adopta estrictamente su sistema gráfico:
- **Paleta Cromática Oficial:**
  - Azul Noche (Primario): `#0F172A`
  - Azul Agua (Sanitarias / Secundario): `#0284C7`
  - Ámbar Energía (Electricidad / Acento CTA): `#F59E0B`
  - Gris Pizarra (Textos técnicos): `#334155`
  - Blanco Humo (Fondos claros): `#F8FAFC`
  - *(Acento de apoyo para Obras Menores y Seguridad en catálogo: Verde Esmeralda `#047857` / `#10B981` en convivencia armónica con la paleta base).*
- **Sistema Tipográfico:** `Montserrat` (600, 700, 800 para titulares y marca) + `Inter` (400, 500, 600 para párrafos, fichas técnicas y formularios).
- **Recursos Gráficos Base:** Pictograma circular de LORGAS (techo, rayo y gota), retícula ortogonal técnica al 6% de opacidad y contenedores iconográficos redondeados (`12 px`).
- **Nota de Evolución de Bajada de Marca:** En `index.html` se mantiene el manual base v1.0; en la nueva interfaz comercial (`web_lorgas.html`) se amplía la bajada operativa a *"Servicios Técnicos Integrales • Hogares y Empresas"* para reflejar las 19 especialidades.

---

## 3. Alcance Técnico Seleccionado (Acotado)
- **Servicio / Paquete Base:** DEV-APP — Aplicación Web Estática de Alta Conversión + Integración Webhook `n8n`
- **Infraestructura Asignada:** GitHub Pages / Cloudflare Pages + Webhook `n8n` (Costo hosting $0 - Estático rápido con SSL).
- **Entregables Incluidos en Fase 1 (Ampliada):**
  1. **Manual de Identidad Visual Base (`index.html`):** Preservado sin modificaciones como documento rector de marca v1.0.
  2. **Sitio Web Comercial Ampliado (`web_lorgas.html`):** Estructura responsive *Mobile-First* con catálogo filtrable por las 3 áreas (19 servicios específicos), buscador instantáneo, diferenciación **Hogares vs. Empresas**, flujo de atención en terreno y formulario inteligente pre-cargable.
  3. **Integración de Captura de Prospectos:** Envío estructurado de solicitudes hacia webhook `n8n` (para registro ordenado y notificación inmediata) + generación dinámica de mensaje hacia WhatsApp `+56 9 2084 9193`.
  4. **SEO Técnico Base y Analítica:** Meta etiquetas localizadas (`es-CL`), Open Graph, datos estructurados `Schema.org` (`LocalBusiness` / `HomeAndConstructionBusiness`) y configuración base GA4 / Search Console.

---

## 4. Fronteras de Alcance y Exclusiones Explícitas
- **Costos directos a cargo del cliente:** Registro/renovación del dominio `lorgas.cl` (NIC Chile), cuentas de correo corporativas propias y consumo de APIs externas o pauta publicitaria.
- **Exclusiones específicas:** Sujeto a exclusiones estándar de política comercial ZBITS (sin gestión continua de SEO/Ads ni pagos de licencias/dominios de terceros).
- **Evolución Fase 2 (Cross-Sell futuro):** Automatización avanzada de seguimiento comercial, cotizador PDF automático por especialidad, integración con ERP Odoo + facturación electrónica SII o módulos de IA una vez estabilizada la Fase 1.

---

## 5. Checklist Previo a Emitir Cotización Formal
- [x] Documentar ampliación de servicios (Sanitarias/Gasfitería, Electricidad y Obras Menores/Seguridad) para Hogares y Empresas.
- [x] Preservar `index.html` (Manual de Identidad Visual v1.0) como referencia oficial sin alteraciones.
- [ ] Validar acceso DNS del dominio `lorgas.cl` (NIC Chile / Cloudflare) para despliegue.
- [ ] Configurar URL productiva del webhook `n8n` en el formulario de `web_lorgas.html`.
- [ ] Calcular horas-hombre considerando la ampliación del catálogo y definir condiciones de pago: **50% anticipo al aprobar alcance / 50% contra validación en staging antes de paso a producción**.