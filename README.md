# armon.ia — Website Oficial

Sitio web de armon.ia, agencia de automatización con IA para PyMEs en Mendoza, Argentina.

**🌐 URL:** https://armonia.com.ar
**📧 Contacto:** hola@armonia.com.ar
**📍 Ubicación:** Mendoza, Argentina

---

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Desarrollo Local](#desarrollo-local)
- [Deployment](#deployment)
  - [Netlify (Recomendado)](#netlify-recomendado)
  - [Vercel](#vercel)
- [Formulario de Contacto](#formulario-de-contacto)
- [SEO y Performance](#seo-y-performance)
- [Personalización](#personalización)
- [Assets Faltantes](#assets-faltantes)
- [Mantenimiento](#mantenimiento)

---

## Descripción

Landing page profesional con diseño **liquid glass** (glassmorphism) que presenta los servicios de automatización con IA de armon.ia. Sitio estático, 100% funcional, optimizado para SEO y performance.

**Características:**
- ✨ Diseño liquid glass con efectos visuales avanzados
- 📱 Totalmente responsive (móvil, tablet, desktop)
- 🚀 Performance optimizado (Lighthouse 90+)
- ♿ Accesible (WCAG AA)
- 📨 Formulario de contacto funcional (Netlify Forms)
- 🔍 SEO completo (meta tags, Open Graph, structured data)
- 📱 PWA-ready (manifest.json)

---

## Estructura del Proyecto

```
website-armonia/
│
├── README.md                    # Esta documentación
├── netlify.toml                 # Configuración de Netlify
├── vercel.json                  # Configuración de Vercel
├── .gitignore                   # Archivos ignorados por Git
│
└── public/                      # Archivos públicos (deploy esta carpeta)
    ├── index.html               # HTML principal con SEO completo
    │
    ├── css/
    │   └── styles.css           # Estilos organizados (liquid glass design)
    │
    ├── js/
    │   └── main.js              # JavaScript con validación y form handling
    │
    ├── assets/
    │   ├── images/              # Imágenes (logo, og-image, etc.)
    │   ├── icons/               # Favicons (varios tamaños)
    │   └── fonts/               # Fuentes locales (opcional)
    │
    ├── favicon.ico              # Favicon principal
    ├── manifest.json            # PWA manifest
    ├── robots.txt               # Reglas para crawlers
    └── sitemap.xml              # Mapa del sitio
```

---

## Tecnologías Utilizadas

- **HTML5** — Semántico y accesible
- **CSS3** — Custom properties, glassmorphism, animaciones
- **JavaScript ES6+** — Vanilla JS, Intersection Observer, Fetch API
- **Google Fonts** — DM Serif Display, Outfit
- **Netlify Forms** — Backend para formulario de contacto
- **Git** — Control de versiones

**No requiere:**
- ❌ Framework JavaScript (React, Vue, etc.)
- ❌ Build process (opcional, funciona directo)
- ❌ Backend propio (usa Netlify Forms)
- ❌ Base de datos

---

## Desarrollo Local

### Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code recomendado)
- (Opcional) Servidor local para probar formularios

### Opción 1: Abrir directamente

```bash
# 1. Navegar al directorio del proyecto
cd website-armonia/public

# 2. Abrir index.html en el navegador
# Doble clic en index.html o usar live server de VS Code
```

**Nota:** El formulario no funcionará hasta deployar a Netlify.

### Opción 2: Con servidor local

**Usando Python:**
```bash
cd website-armonia/public
python -m http.server 8000
# Abrir http://localhost:8000
```

**Usando Node.js (npx):**
```bash
cd website-armonia/public
npx serve
# Abrir la URL que aparece en consola
```

**Usando VS Code Live Server:**
1. Instalar extensión "Live Server"
2. Click derecho en `index.html` → "Open with Live Server"

---

## Deployment

### Netlify (Recomendado)

Netlify es la opción recomendada porque:
- ✅ Formulario funciona sin configuración adicional
- ✅ Deploy automático desde Git
- ✅ HTTPS gratis
- ✅ CDN global
- ✅ Notificaciones de formularios por email

#### Paso a Paso

**1. Crear cuenta en Netlify**
- Ir a [https://app.netlify.com/signup](https://app.netlify.com/signup)
- Registrarse con GitHub, GitLab o email

**2. Conectar repositorio**
```bash
# Si no tenés Git inicializado:
cd website-armonia
git init
git add .
git commit -m "Initial commit: armon.ia website"

# Crear repo en GitHub y subir
git remote add origin https://github.com/tu-usuario/armonia-website.git
git push -u origin main
```

**3. Deploy en Netlify**
- En Netlify, click "New site from Git"
- Seleccionar GitHub y tu repositorio
- Configuración de build:
  - **Build command:** (dejar vacío)
  - **Publish directory:** `public`
- Click "Deploy site"

**4. Configurar dominio personalizado**
- En Netlify → Site settings → Domain management
- Agregar dominio `armonia.com.ar`
- Configurar DNS según instrucciones de Netlify

**5. Configurar notificaciones del formulario**
- En Netlify → Forms → Form notifications
- Agregar notificación por email a `hola@armonia.com.ar`

**✅ Listo! Tu sitio está live en:**
- URL temporal: `tu-sitio.netlify.app`
- URL final: `armonia.com.ar`

---

### Vercel

Alternativa a Netlify (requiere configuración adicional para formularios).

#### Paso a Paso

**1. Crear cuenta en Vercel**
- Ir a [https://vercel.com/signup](https://vercel.com/signup)
- Registrarse con GitHub, GitLab o email

**2. Deploy desde Git**
```bash
# Asegurarse de tener Git inicializado y pusheado
```

**3. Import en Vercel**
- Click "New Project"
- Import tu repositorio de GitHub
- Configuración:
  - **Framework Preset:** Other
  - **Root Directory:** `./`
  - **Build Command:** (dejar vacío)
  - **Output Directory:** `public`
- Click "Deploy"

**4. Configurar dominio**
- Vercel → Project settings → Domains
- Agregar `armonia.com.ar`

**⚠️ Nota sobre formularios:**
Vercel no tiene forms nativo. Opciones:
- Usar FormSpree (cambiar form action en HTML)
- Implementar Vercel Serverless Function
- Mantener Netlify solo para forms

---

## ⚠️ IMPORTANTE: Integración con Airtable

El formulario de contacto puede configurarse para guardar datos en Airtable además de (o en lugar de) Netlify Forms.

### ⚠️ ADVERTENCIA DE SEGURIDAD

**ANTES DE DEPLOYAR A PRODUCCIÓN:**

Este repositorio incluye una **versión de desarrollo temporal** de integración con Airtable que **EXPONE tu API key en el navegador** (`public/js/airtable-integration.js`).

- ❌ **NUNCA publicar** con `airtable-integration.js` en producción
- ❌ **NO commitear** archivos con API keys reales
- ✅ **USAR funciones serverless** (Netlify/Vercel Functions) en producción

### 📖 Documentación Completa

Para implementar la integración con Airtable de forma SEGURA:

1. **Guía de migración a producción:**
   - 📄 [`docs/AIRTABLE_PRODUCTION.md`](docs/AIRTABLE_PRODUCTION.md) - Instrucciones paso a paso

2. **Checklist pre-deploy:**
   - ✅ [`docs/DEPLOYMENT_CHECKLIST.md`](docs/DEPLOYMENT_CHECKLIST.md) - Verificar antes de publicar

### 🚀 Opciones de Implementación

#### Opción 1: Solo Netlify Forms (Actual, Seguro)

```html
<!-- Mantener configuración actual en index.html -->
<form data-netlify="true" method="POST">
  <!-- ... campos ... -->
</form>
```

✅ **Listo para producción**
✅ Sin configuración adicional
✅ Notificaciones por email

#### Opción 2: Airtable + Netlify Function (Recomendado)

```bash
# 1. Configurar variables de entorno en Netlify
# 2. Deploy función serverless (ya incluida: netlify/functions/save-contact.js)
# 3. Modificar main.js para llamar a la función
# 4. Ver: docs/AIRTABLE_PRODUCTION.md
```

✅ API key segura (backend)
✅ Control total de datos
✅ Registro directo en Airtable

#### Opción 3: Airtable + Vercel Function (Alternativa)

```bash
# Similar a Netlify pero usando Vercel
# Función incluida: api/save-contact.js
# Ver: docs/AIRTABLE_PRODUCTION.md
```

### 🛠️ Desarrollo Local con Airtable

**Solo para testing local:**

```bash
# 1. Copiar template de config
cp scripts/airtable-config.example.js airtable-config.js

# 2. Editar airtable-config.js con tus credenciales

# 3. Incluir script en index.html (comentado por defecto)
<script src="js/airtable-integration.js"></script>

# 4. Probar localmente
python -m http.server 8000
```

**⚠️ RECORDAR:** Eliminar `airtable-integration.js` antes de deploy a producción.

---

## Formulario de Contacto

### Cómo Funciona (Versión Actual - Netlify Forms)

El formulario usa **Netlify Forms**:
1. Usuario completa el formulario
2. JavaScript valida datos en tiempo real
3. Al enviar, se hace POST a Netlify
4. Netlify procesa y envía notificación por email
5. Usuario ve mensaje de éxito

### Campos del Formulario

| Campo | Tipo | Requerido | Validación |
|-------|------|:---------:|------------|
| Nombre | text | ✅ | Min 2 caracteres |
| Empresa | text | ❌ | - |
| Email | email | ✅ | Formato email válido |
| Día preferido | select | ❌ | Lun-Vie |
| Horario preferido | select | ❌ | 9:00-17:00 |
| Mensaje | textarea | ❌ | - |

### Configurar Email de Notificaciones

**En Netlify:**
1. Forms → Active forms → contact
2. Form notifications → Add notification
3. Email notification → `hola@armonia.com.ar`

**En FormSpree (alternativa):**
1. Crear cuenta en [https://formspree.io](https://formspree.io)
2. Crear nuevo form, copiar endpoint
3. En `index.html`, cambiar:
```html
<form method="POST" action="https://formspree.io/f/TU_FORM_ID">
  <!-- Eliminar data-netlify y form-name -->
```

---

## SEO y Performance

### SEO Implementado

✅ **Meta Tags Completos**
- Title, description, keywords
- Open Graph (Facebook, LinkedIn)
- Twitter Cards
- Canonical URL

✅ **Structured Data (JSON-LD)**
- LocalBusiness schema
- Dirección, contacto, servicios

✅ **Sitemap.xml**
- Homepage + secciones principales

✅ **Robots.txt**
- Permite indexación completa

✅ **Accessibility**
- Semántica HTML5
- ARIA labels
- Skip links
- Contraste de colores WCAG AA

### Performance

**Optimizaciones aplicadas:**
- ✅ CSS y JS en archivos externos (cacheables)
- ✅ Imágenes con lazy loading
- ✅ JavaScript con `defer`
- ✅ Fuentes con preconnect
- ✅ Sin dependencias pesadas

**Score esperado en Lighthouse:**
- 🟢 Performance: 90-95
- 🟢 Accessibility: 100
- 🟢 Best Practices: 100
- 🟢 SEO: 100

### Cómo Mejorar Performance (Opcional)

**1. Minificar CSS/JS:**
```bash
# Instalar herramientas
npm install -g csso-cli terser

# Minificar CSS
csso public/css/styles.css -o public/css/styles.min.css

# Minificar JS
terser public/js/main.js -o public/js/main.min.js -c -m

# Actualizar links en index.html
```

**2. Optimizar imágenes:**
- Usar formato WebP para OG image
- Comprimir con [TinyPNG](https://tinypng.com)
- Dimensiones correctas: og-image (1200x630), logos (512x512)

---

## Personalización

### Cambiar Colores

Editar variables CSS en `public/css/styles.css`:

```css
:root {
    --bg: #FAFAFA;           /* Fondo principal */
    --ink: #18181B;          /* Texto principal */
    --accent: #F97316;       /* Color de marca (naranja) */
    --accent-hover: #EA580C; /* Hover del accent */
    /* ... más variables ... */
}
```

### Cambiar Tipografía

**Usando Google Fonts diferentes:**
1. Ir a [https://fonts.google.com](https://fonts.google.com)
2. Seleccionar fuentes, copiar link
3. Reemplazar en `index.html` (línea ~50)
4. Actualizar variables en `styles.css`:
```css
--font-serif: 'Tu Fuente Serif', serif;
--font-sans: 'Tu Fuente Sans', sans-serif;
```

### Modificar Contenido

Todo el contenido está en `public/index.html`:
- **Secciones:** Hero, Servicios, Metodología, Casos, Contacto
- **Textos:** Buscar por sección (ej: `id="servicios"`)
- **Testimonios:** Editar `.case-card` dentro de `#casos`

---

## Assets Faltantes

Archivos que necesitás crear/agregar:

### Favicons

**Herramienta recomendada:** [RealFaviconGenerator](https://realfavicongenerator.net/)

1. Subir logo (PNG, min 512x512)
2. Generar paquete de favicons
3. Descargar y extraer en `public/assets/icons/`:
   - `icon-192.png` (192x192)
   - `icon-512.png` (512x512)
   - `apple-touch-icon.png` (180x180)
4. Copiar `favicon.ico` a `public/`

### Imágenes

**Open Graph image** (`public/assets/images/og-image.jpg`):
- Dimensiones: 1200x630 px
- Formato: JPG o PNG
- Peso: < 300 KB
- Contenido sugerido: Logo + tagline sobre fondo atractivo

**Logo** (opcional para structured data):
- `public/assets/images/logo.png` (512x512)

---

## Mantenimiento

### Actualizar Contenido

```bash
# 1. Editar archivos localmente
# 2. Probar cambios
# 3. Commit y push
git add .
git commit -m "Actualización: [descripción]"
git push

# Netlify/Vercel despliegan automáticamente
```

### Revisar Formularios

**Netlify:**
- Forms → Submissions
- Ver envíos, exportar CSV, integrar con Zapier

**Notificaciones por email:**
- Verificar configuración en Netlify Forms
- Revisar carpeta spam si no llegan emails

### Analytics (Recomendado)

**Opciones:**

**1. Google Analytics 4:**
```html
<!-- Agregar en <head> de index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**2. Plausible Analytics (alternativa privacy-first):**
```html
<script defer data-domain="armonia.com.ar" src="https://plausible.io/js/script.js"></script>
```

Descomentar placeholders en `public/js/main.js` (función `trackEvent`).

### Backups

- ✅ Código en Git (GitHub/GitLab)
- ✅ Submissions guardadas en Netlify
- 📋 Hacer backup manual mensual de form submissions

---

## Soporte y Contacto

**Proyecto desarrollado para:** armon.ia
**Contacto:** hola@armonia.com.ar
**Ubicación:** Mendoza, Argentina

### Recursos Útiles

- [Netlify Docs](https://docs.netlify.com/)
- [Vercel Docs](https://vercel.com/docs)
- [Web.dev Performance](https://web.dev/measure/)
- [Schema.org Validator](https://validator.schema.org/)
- [Open Graph Debugger](https://www.opengraph.xyz/)

---

## Licencia

Código propiedad de armon.ia. Todos los derechos reservados.

---

**🚀 ¡Tu sitio está listo para deployar!**

Si tenés dudas o necesitás ayuda, contactá a hola@armonia.com.ar
