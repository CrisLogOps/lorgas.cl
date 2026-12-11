# LORGAS (`lorgas.cl`) — Propuesta Web Modular (GitHub + Netlify)

Sitio estático modular con carga segura de componentes (`header.html` y `footer.html`), listo para publicar en **Netlify** (enlace de evaluación inmediato) y migrar luego al dominio oficial `lorgas.cl`.

## Estructura del Repositorio (Raíz)
```text
.
├── index.html                      # Página principal
├── netlify.toml                    # Configuración de publicación y cabeceras de seguridad HTTP
├── _headers                        # Reglas de seguridad complementarias
├── robots.txt                      # Directiva de indexación para buscadores
├── sitemap.xml                     # Mapa del sitio para Google Search Console
├── components/
│   ├── header.html                 # Barra superior y cabecera modular
│   └── footer.html                 # Pie de página institucional modular
├── css/
│   └── styles.css                  # Tokens de marca y estilos responsivos
├── img/
│   ├── logo-lorgas-principal.svg   # Logotipo positivo
│   ├── logo-lorgas-negativo.svg    # Logotipo negativo
│   └── favicon-lorgas.svg        # Pictograma favicon
└── js/
    └── app.js                      # Cargador seguro de componentes y formulario webhook n8n
```
