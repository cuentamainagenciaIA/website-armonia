# 🔗 Integración Formulario Web → Airtable

## Resumen de la Implementación

Este documento resume la integración del formulario de contacto de armon.ia con Airtable para almacenar leads automáticamente.

---

## 📁 Archivos Creados

### 1. Scripts de Integración (Desarrollo Temporal - INSEGURO)

```
public/js/airtable-integration.js
```
- **Propósito:** Integración directa con Airtable desde el navegador
- **⚠️ ADVERTENCIA:** Expone API key en el navegador - SOLO para desarrollo local
- **Uso:** Testing local antes de implementar función serverless
- **Producción:** ❌ ELIMINAR antes de deploy

```
airtable-config.example.js
```
- **Propósito:** Template de configuración con credenciales
- **Uso:** Copiar como `airtable-config.js` y completar credenciales
- **Producción:** ✅ Commitear (es template vacío)

### 2. Funciones Serverless (Producción - SEGURO)

```
netlify/functions/save-contact.js
```
- **Propósito:** Función serverless de Netlify para guardar contactos
- **Seguridad:** ✅ API key en variables de entorno (backend)
- **Uso:** Deploy automático con Netlify
- **Producción:** ✅ Listo para usar

```
api/save-contact.js
```
- **Propósito:** Función serverless de Vercel (alternativa a Netlify)
- **Seguridad:** ✅ API key en variables de entorno (backend)
- **Uso:** Deploy automático con Vercel
- **Producción:** ✅ Listo para usar (si usás Vercel)

### 3. Documentación

```
docs/AIRTABLE_TABLE_SETUP.md
```
- **Propósito:** Guía paso a paso para crear tabla en Airtable
- **Contenido:**
  - Campos necesarios con tipos y configuración
  - Cómo obtener Base ID y Table ID
  - Cómo crear Personal Access Token (PAT)
  - Configuración de notificaciones

```
docs/AIRTABLE_PRODUCTION.md
```
- **Propósito:** Guía completa de migración a producción
- **Contenido:**
  - Advertencias de seguridad
  - Setup de Netlify Functions paso a paso
  - Setup de Vercel Functions (alternativa)
  - Testing local con CLI
  - Troubleshooting
  - Checklist pre-producción

```
DEPLOYMENT_CHECKLIST.md
```
- **Propósito:** Checklist exhaustivo pre-deploy
- **Contenido:**
  - Seguridad Airtable (CRÍTICO)
  - Assets y contenido
  - SEO y metadata
  - Performance
  - Testing post-deployment
  - Confirmación final

```
AIRTABLE_INTEGRATION.md
```
- **Propósito:** Este documento - resumen y guía rápida

### 4. Configuración

```
package.json
```
- **Propósito:** Dependencias para funciones serverless
- **Contenido:**
  - `node-fetch` para llamadas HTTP
  - `netlify-cli` para testing local
  - Scripts de desarrollo

```
.env.example
```
- **Propósito:** Template de variables de entorno
- **Uso:** Copiar como `.env` para desarrollo local
- **Producción:** Configurar en Netlify/Vercel Dashboard

### 5. Actualizaciones a Archivos Existentes

```
.gitignore
```
- **Agregado:**
  - `airtable-config.js` (credenciales)
  - `public/js/airtable-integration.js` (script temporal)

```
README.md
```
- **Agregado:**
  - Sección "⚠️ IMPORTANTE: Integración con Airtable"
  - Advertencias de seguridad
  - Links a documentación
  - Opciones de implementación

---

## 🚀 Guía Rápida de Implementación

### Opción A: Solo Netlify Forms (Actual - Más Simple)

**Estado:** ✅ Ya funciona, sin cambios necesarios

**Ventajas:**
- Sin configuración adicional
- Notificaciones por email automáticas
- Cero costo

**Desventajas:**
- Datos solo en Netlify Dashboard
- Sin integración directa con CRM
- Exportación manual si necesitás los datos

**Recomendado para:** Sitios nuevos, bajo volumen de contactos

### Opción B: Airtable + Función Serverless (Recomendado)

**Estado:** 🛠️ Requiere configuración (30-60 minutos)

**Pasos:**
1. ✅ [Crear tabla en Airtable](docs/AIRTABLE_TABLE_SETUP.md)
2. ✅ [Configurar función serverless](docs/AIRTABLE_PRODUCTION.md)
3. ✅ [Verificar checklist de deployment](DEPLOYMENT_CHECKLIST.md)

**Ventajas:**
- Datos centralizados en Airtable
- Fácil integración con Zapier/Make
- Control total de los datos
- Automatizaciones de Airtable disponibles

**Desventajas:**
- Requiere configuración inicial
- Costo potencial de Airtable (gratis hasta 1,200 records/base)

**Recomendado para:** Empresas que ya usan Airtable, alto volumen de contactos

### Opción C: Ambas (Netlify Forms + Airtable)

**Estado:** 🛠️ Requiere configuración adicional

**Pasos:**
1. Mantener `data-netlify="true"` en formulario
2. Implementar función Airtable además de Netlify Forms
3. Modificar `main.js` para enviar a ambos endpoints

**Ventajas:**
- Redundancia (backup automático)
- Datos en dos lugares
- No perdés contactos si uno falla

**Desventajas:**
- Más complejo de mantener
- Posible duplicación de notificaciones

**Recomendado para:** Sitios críticos que no pueden perder leads

---

## 📊 Estructura de la Tabla Airtable

### Campos Requeridos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `Timestamp` | Created time | Fecha/hora automática |
| `Nombre` | Single line text | Nombre del contacto |
| `Empresa` | Single line text | Empresa (opcional) |
| `Email` | Email | Email del contacto |
| `DiaPreferido` | Single select | Día para llamada (Lun-Vie) |
| `HorarioPreferido` | Single select | Horario preferido |
| `Mensaje` | Long text | Mensaje adicional |
| `Origen` | Single line text | "Website armon.ia" |
| `Estado` | Single select | Nuevo, Contactado, Calificado, Cerrado |

**Ver guía completa:** [docs/AIRTABLE_TABLE_SETUP.md](docs/AIRTABLE_TABLE_SETUP.md)

---

## 🔐 Seguridad

### ⚠️ CRÍTICO: NO Hacer en Producción

- ❌ Incluir `airtable-integration.js` en el código deployado
- ❌ Commitear archivos con API keys reales
- ❌ Usar integración directa desde navegador
- ❌ Exponer credenciales en código frontend

### ✅ Buenas Prácticas

- ✅ Usar funciones serverless (Netlify/Vercel)
- ✅ API keys en variables de entorno
- ✅ `.env` en `.gitignore`
- ✅ Validación de datos en backend
- ✅ Rate limiting en función (opcional)

---

## 🧪 Testing

### Testing Local (Desarrollo)

**Con script temporal (INSEGURO):**
```bash
# 1. Copiar config
cp scripts/airtable-config.example.js airtable-config.js

# 2. Editar con credenciales reales
# 3. Incluir script en index.html (comentado)

# 4. Servidor local
cd public
python -m http.server 8000

# 5. Abrir http://localhost:8000
# 6. Probar formulario
```

**Con Netlify CLI (SEGURO):**
```bash
# 1. Crear .env con credenciales
cp .env.example .env

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor Netlify
npm run dev

# 4. Abrir http://localhost:8888
# 5. Probar formulario
```

### Testing en Producción

1. Deploy a preview URL (Netlify/Vercel)
2. Completar formulario con datos de prueba
3. Verificar en Airtable que se creó registro
4. Revisar logs de función
5. Si todo OK → Deploy a producción

---

## 🐛 Troubleshooting Rápido

### Problema: Formulario no envía datos

**Verificar:**
1. ¿Variables de entorno configuradas correctamente?
2. ¿Función serverless deployada?
3. ¿Endpoint correcto en `main.js`?
4. ¿Errores en consola del navegador?
5. ¿Logs de función en Netlify/Vercel?

### Problema: Error 401 (Unauthorized)

**Causa:** API key inválida o sin permisos

**Solución:**
1. Regenerar Personal Access Token
2. Verificar scopes: `data.records:read` + `data.records:write`
3. Actualizar variable `AIRTABLE_API_KEY`
4. Redeploy

### Problema: Error 404 (Not Found)

**Causa:** Base ID o Table ID incorrectos

**Solución:**
1. Revisar URL de Airtable
2. Copiar IDs correctamente (app... y tbl...)
3. Actualizar variables
4. Redeploy

**Ver guía completa:** [docs/AIRTABLE_PRODUCTION.md#troubleshooting](docs/AIRTABLE_PRODUCTION.md)

---

## 📚 Orden de Lectura Recomendado

**Si sos nuevo en Airtable:**
1. Este documento (overview)
2. [docs/AIRTABLE_TABLE_SETUP.md](docs/AIRTABLE_TABLE_SETUP.md) - crear tabla
3. [docs/AIRTABLE_PRODUCTION.md](docs/AIRTABLE_PRODUCTION.md) - implementar función
4. [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - antes de deploy

**Si ya tenés Airtable configurado:**
1. [docs/AIRTABLE_PRODUCTION.md](docs/AIRTABLE_PRODUCTION.md) - directo a implementación
2. [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - verificar antes de deploy

**Solo necesitás referencia rápida:**
1. Este documento - resumen
2. Checklist específico según lo que necesites

---

## ⏱️ Tiempo Estimado de Implementación

| Tarea | Tiempo Estimado |
|-------|-----------------|
| Crear tabla en Airtable | 10-15 minutos |
| Obtener credenciales (PAT, IDs) | 5 minutos |
| Configurar variables de entorno | 5 minutos |
| Modificar código frontend | 10 minutos |
| Testing local | 10-15 minutos |
| Deploy y testing en producción | 10 minutos |
| **TOTAL** | **50-70 minutos** |

*Tiempos para desarrollador con conocimientos básicos de web dev.*

---

## 💰 Costos

### Airtable

- **Plan Free:** 1,200 records por base (más que suficiente para empezar)
- **Plan Plus:** $10/usuario/mes - 5,000 records/base
- **Plan Pro:** $20/usuario/mes - 50,000 records/base

### Netlify/Vercel

- **Functions:** Gratis hasta 125,000 ejecuciones/mes (más que suficiente)
- **Bandwidth:** Gratis hasta 100 GB/mes

**Para un sitio como armon.ia:** $0/mes (dentro de límites gratuitos)

---

## 🎯 Próximos Pasos

### Implementación Básica (Mínimo Viable)

1. [ ] Crear tabla WebLeads en Airtable
2. [ ] Configurar función Netlify
3. [ ] Deploy y testing

**Tiempo:** ~1 hora

### Implementación Completa (Recomendado)

1. [ ] Todo lo de implementación básica +
2. [ ] Configurar notificaciones de Airtable
3. [ ] Crear vistas personalizadas (Pendientes, En Proceso)
4. [ ] Configurar automatizaciones
5. [ ] Analytics de formulario

**Tiempo:** ~2-3 horas

### Optimizaciones Futuras (Opcional)

1. [ ] Rate limiting en función serverless
2. [ ] Integración con Zapier/Make
3. [ ] Enriquecimiento de datos (ej: geolocalización)
4. [ ] A/B testing de formulario
5. [ ] Dashboard de métricas

---

## 📞 Soporte

**Email:** hola@armonia.com.ar

**Recursos:**
- [Netlify Functions Docs](https://docs.netlify.com/functions/overview/)
- [Airtable API Docs](https://airtable.com/developers/web/api/introduction)
- [Vercel Functions Docs](https://vercel.com/docs/functions/serverless-functions)

---

**✨ ¡Tu integración está lista para implementar!**

Elegí la opción que mejor se adapte a tus necesidades y seguí la guía correspondiente.
