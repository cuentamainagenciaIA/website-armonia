# ✅ Checklist de Deployment - armon.ia Website

Verificar cada punto antes de publicar el sitio en producción.

---

## 🚨 SEGURIDAD AIRTABLE (CRÍTICO)

### ⚠️ Si estás usando integración con Airtable:

- [ ] **Función serverless implementada** (Netlify o Vercel Function)
- [ ] **Variables de entorno configuradas** en Netlify/Vercel Dashboard
  - [ ] `AIRTABLE_API_KEY`
  - [ ] `AIRTABLE_BASE_ID`
  - [ ] `AIRTABLE_TABLE_ID`
- [ ] **API key NO está en código frontend** (verificar con DevTools)
- [ ] **`airtable-integration.js` eliminado** del código de producción
- [ ] **`airtable-config.js` NO commiteado** (verificar historial de Git)
- [ ] **`.gitignore` actualizado** con archivos sensibles
- [ ] **`main.js` modificado** para llamar a función serverless
- [ ] **Formulario probado en preview/staging** antes de producción
- [ ] **Registro de prueba aparece en Airtable** correctamente
- [ ] **Logs de función revisados** sin errores

### 📖 Si no estás seguro:

- [ ] Leer `docs/AIRTABLE_PRODUCTION.md` completo
- [ ] Probar localmente con Netlify/Vercel CLI
- [ ] Hacer deploy a preview URL primero

---

## 🎨 ASSETS Y CONTENIDO

### Favicons

- [ ] **Favicon.ico** en `/public/` (16x16, 32x32)
- [ ] **icon-192.png** en `/public/assets/icons/` (192x192)
- [ ] **icon-512.png** en `/public/assets/icons/` (512x512)
- [ ] **apple-touch-icon.png** en `/public/assets/icons/` (180x180)
- [ ] **manifest.json** actualizado con rutas correctas

### Imágenes

- [ ] **OG image** creada (`/public/assets/images/og-image.jpg`)
  - Dimensiones: 1200x630 px
  - Peso: < 300 KB
  - Contenido: Logo + tagline
- [ ] **Logo** agregado (`/public/assets/images/logo.png`) - opcional
- [ ] **Imágenes optimizadas** (comprimidas con TinyPNG o similar)
- [ ] **Formato WebP** para imágenes grandes (opcional pero recomendado)

### Contenido

- [ ] **Textos revisados** sin typos ni errores
- [ ] **Email de contacto** actualizado (hola@armonia.com.ar)
- [ ] **Links internos** funcionan correctamente
- [ ] **Links externos** abren en nueva pestaña (`target="_blank"`)
- [ ] **Testimonios** con nombres y roles reales (o placeholder genérico)

---

## 🔍 SEO Y METADATA

### Meta Tags

- [ ] **Title** actualizado (< 60 caracteres)
- [ ] **Description** actualizada (< 160 caracteres)
- [ ] **Keywords** relevantes
- [ ] **Open Graph tags** completos (og:title, og:description, og:image, og:url)
- [ ] **Twitter Card tags** completos
- [ ] **Canonical URL** correcto (dominio final)

### Structured Data

- [ ] **JSON-LD** en `<head>` con datos correctos
- [ ] **LocalBusiness schema** con dirección real
- [ ] **OfferCatalog** con servicios actualizados
- [ ] **Validar structured data** en [Schema.org Validator](https://validator.schema.org/)

### Archivos SEO

- [ ] **sitemap.xml** generado y actualizado
- [ ] **robots.txt** permite indexación (`User-agent: * / Allow: /`)
- [ ] **Sitemap URL** agregada a Google Search Console

---

## ⚡ PERFORMANCE

### Optimizaciones

- [ ] **CSS minificado** (opcional: usar `csso` o similar)
- [ ] **JavaScript minificado** (opcional: usar `terser` o similar)
- [ ] **Imágenes con lazy loading** (`loading="lazy"`)
- [ ] **JavaScript con defer** (`<script defer>`)
- [ ] **Fuentes con preconnect** (Google Fonts)
- [ ] **Sin dependencias pesadas** innecesarias

### Testing

- [ ] **Lighthouse audit** ejecutado en Chrome DevTools
  - Performance: > 90
  - Accessibility: > 90
  - Best Practices: > 90
  - SEO: > 90
- [ ] **PageSpeed Insights** testeado en [web.dev/measure](https://web.dev/measure/)
- [ ] **Mobile Friendly Test** de Google pasado

---

## 📱 RESPONSIVE Y ACCESIBILIDAD

### Responsive Design

- [ ] **Probado en móvil** (iPhone, Android)
- [ ] **Probado en tablet** (iPad, Android tablet)
- [ ] **Probado en desktop** (1920x1080, 1366x768)
- [ ] **Menú mobile** funciona correctamente
- [ ] **Formulario usable** en pantallas pequeñas
- [ ] **Botones táctiles** con área suficiente (min 48x48px)

### Accesibilidad

- [ ] **Navegación por teclado** funciona (Tab, Enter, Escape)
- [ ] **Contraste de colores** cumple WCAG AA
- [ ] **ARIA labels** en elementos interactivos
- [ ] **Skip links** funcionan
- [ ] **Alt text** en imágenes importantes
- [ ] **Focus visible** en elementos interactivos

---

## 📧 FORMULARIO DE CONTACTO

### Configuración

- [ ] **Formulario funciona** y envía datos correctamente
- [ ] **Validación client-side** implementada
- [ ] **Mensajes de error** claros y en español
- [ ] **Mensaje de éxito** se muestra al enviar
- [ ] **Botón de envío** muestra loading state

### Backend

- [ ] **Netlify Forms configurado** (si no usás Airtable)
  - [ ] `data-netlify="true"` en el form
  - [ ] `name="contact"` en el form
  - [ ] Formulario probado en producción
- [ ] **O Airtable configurado** (si usás integración)
  - [ ] Ver checklist de Seguridad Airtable arriba

### Notificaciones

- [ ] **Email de notificación** configurado en Netlify/FormSpree
- [ ] **Email de destino** correcto (hola@armonia.com.ar)
- [ ] **Notificación de prueba** enviada y recibida
- [ ] **Carpeta spam** revisada (si no llegan emails)

---

## 🌐 DEPLOYMENT

### Pre-Deploy

- [ ] **Código en Git** (commiteado y pusheado)
- [ ] **`.env` NO commiteado** (verificar)
- [ ] **Archivos sensibles protegidos** (.gitignore actualizado)
- [ ] **Branch correcta** (main/master)

### Hosting

#### Netlify

- [ ] **Sitio conectado** a repositorio GitHub
- [ ] **Build settings** correctos:
  - Build command: (vacío)
  - Publish directory: `public`
- [ ] **Variables de entorno** configuradas (si aplica)
- [ ] **Deploy preview** exitoso
- [ ] **Production deploy** exitoso

#### Vercel

- [ ] **Proyecto importado** desde GitHub
- [ ] **Framework Preset:** Other
- [ ] **Root Directory:** `./`
- [ ] **Output Directory:** `public`
- [ ] **Variables de entorno** configuradas (si aplica)
- [ ] **Deploy preview** exitoso
- [ ] **Production deploy** exitoso

### Dominio

- [ ] **Dominio personalizado** configurado (armonia.com.ar)
- [ ] **DNS records** actualizados (A/CNAME según hosting)
- [ ] **SSL/HTTPS** activo y funcionando
- [ ] **Redirect www ↔ non-www** configurado (elegir uno)
- [ ] **Dominio propagado** (verificar con [DNS Checker](https://dnschecker.org/))

---

## 🧪 TESTING POST-DEPLOYMENT

### Funcionalidad

- [ ] **Página carga correctamente** en producción
- [ ] **Todos los links internos funcionan**
- [ ] **Scroll suave** a secciones funciona
- [ ] **Animaciones** se ven correctamente
- [ ] **Efectos glass** funcionan en todos los navegadores

### Formulario

- [ ] **Enviar formulario de prueba REAL** con datos válidos
- [ ] **Verificar datos recibidos**:
  - [ ] En Netlify Dashboard (Forms section)
  - [ ] O en Airtable (tabla WebLeads)
  - [ ] O por email de notificación
- [ ] **Datos correctos** (nombre, email, etc. coinciden)
- [ ] **Timestamp correcto** (zona horaria)

### Cross-Browser

- [ ] **Chrome** (desktop y móvil)
- [ ] **Firefox** (desktop)
- [ ] **Safari** (macOS y iOS)
- [ ] **Edge** (desktop)

### Performance

- [ ] **Tiempo de carga** < 3 segundos
- [ ] **First Contentful Paint** < 1.5s
- [ ] **Time to Interactive** < 3.5s
- [ ] **Sin errores en consola** del navegador

---

## 📊 ANALYTICS (Opcional pero Recomendado)

- [ ] **Google Analytics 4** instalado (o Plausible/Fathom)
- [ ] **Tracking code** agregado en `<head>`
- [ ] **Evento pageview** funcionando
- [ ] **Eventos de formulario** trackeados (opcional)
- [ ] **Conversiones configuradas** en GA4 (opcional)

---

## 🔐 SEGURIDAD

- [ ] **HTTPS habilitado** (lock icon en navegador)
- [ ] **Headers de seguridad** configurados (Netlify/Vercel lo hace automático)
- [ ] **No hay API keys** en código frontend
- [ ] **Formulario con honeypot** para anti-spam (ya implementado)
- [ ] **Rate limiting** en función serverless (opcional)

---

## 📱 EXTRAS (Opcional)

- [ ] **PWA manifest.json** configurado
- [ ] **Service Worker** implementado (opcional)
- [ ] **Chatbot** funcionando (si aplicable)
- [ ] **Google Search Console** agregado
- [ ] **Bing Webmaster Tools** agregado
- [ ] **404 page** personalizada
- [ ] **Favicon dinámico** según theme (dark/light) - opcional

---

## 🔄 POST-LAUNCH

### Inmediato (primeras 24hs)

- [ ] **Monitorear logs** de errores en Netlify/Vercel
- [ ] **Revisar Analytics** (pageviews, tráfico)
- [ ] **Verificar formularios** llegando correctamente
- [ ] **Responder formularios de prueba** rápidamente

### Primera Semana

- [ ] **Google Search Console** verificado y sitemap enviado
- [ ] **Indexación en Google** verificada (site:armonia.com.ar)
- [ ] **Open Graph** verificado con [OpenGraph Debugger](https://www.opengraph.xyz/)
- [ ] **Performance** monitoreado con Web Vitals
- [ ] **Ajustes de UX** según feedback de usuarios

---

## 🆘 ROLLBACK PLAN

Si algo sale mal en producción:

### Netlify

1. **Dashboard → Deploys**
2. **Seleccionar deploy anterior** (Production)
3. **Click "Publish deploy"**
4. Sitio vuelve a versión anterior en < 1 minuto

### Vercel

1. **Dashboard → Deployments**
2. **Seleccionar deployment anterior**
3. **Click "Promote to Production"**
4. Sitio vuelve a versión anterior instantáneamente

---

## 📋 CHECKLIST RÁPIDO (TL;DR)

### CRÍTICO (No deployar sin esto):

- [ ] 🔐 API keys NO en código frontend (si usás Airtable)
- [ ] 🚀 Función serverless deployada (si usás Airtable)
- [ ] 🎨 Favicons agregados
- [ ] 📧 Formulario testeado y funcionando
- [ ] 🌐 Dominio configurado con HTTPS
- [ ] ⚡ Performance Lighthouse > 90

### IMPORTANTE (Hacer cuanto antes):

- [ ] 🔍 SEO completo (meta tags, sitemap, Search Console)
- [ ] 📱 Testing en dispositivos reales
- [ ] ♿ Accesibilidad verificada
- [ ] 📊 Analytics instalado

### OPCIONAL (Nice to have):

- [ ] 🗜️ Assets minificados
- [ ] 🖼️ Imágenes en WebP
- [ ] 📱 PWA configurado

---

## ✅ CONFIRMACIÓN FINAL

Antes de anunciar el sitio públicamente:

- [ ] **Sitio cargando en dominio final** (armonia.com.ar)
- [ ] **HTTPS activo** (candado verde en navegador)
- [ ] **Formulario enviado exitosamente** (prueba real)
- [ ] **Datos recibidos correctamente** (email o Airtable)
- [ ] **Sin errores en consola** del navegador
- [ ] **Performance aceptable** en móvil y desktop
- [ ] **Contenido revisado** sin typos

---

**🎉 ¡Todo listo! Tu sitio está preparado para producción.**

Si encontrás algún problema, revisar la sección **🐛 Troubleshooting** en `docs/AIRTABLE_PRODUCTION.md` o contactar a hola@armonia.com.ar
