# ⚠️ MIGRACIÓN A PRODUCCIÓN - AIRTABLE

Esta guía explica cómo migrar la integración del formulario web con Airtable desde la **versión de desarrollo temporal (INSEGURA)** a la **versión de producción segura** usando funciones serverless.

---

## 🚨 ADVERTENCIA CRÍTICA

### ⛔ NO Publicar Sin Migrar

La versión de desarrollo actual tiene la API key de Airtable **EXPUESTA** en el código JavaScript del frontend (archivo `airtable-integration.js`).

**ESTO ES EXTREMADAMENTE INSEGURO** porque:

- ❌ Cualquier persona que visite tu sitio puede ver tu API key en DevTools del navegador
- ❌ Pueden copiar tu API key y usar tu cuenta de Airtable sin autorización
- ❌ Pueden agregar, modificar o eliminar datos en tus tablas
- ❌ Pueden consumir tu cuota de API de Airtable
- ❌ Pueden acceder a TODAS tus bases y tablas con esa API key

### ✅ Solución: Funciones Serverless

Las funciones serverless (Netlify Functions o Vercel Functions) resuelven este problema:

- ✅ API key almacenada en variables de entorno del servidor (nunca llega al navegador)
- ✅ Usuario no puede ver ni copiar tu API key
- ✅ Control total sobre qué operaciones se permiten
- ✅ Validación de datos en backend antes de guardar
- ✅ Estándar de la industria para este tipo de integraciones

---

## 📋 Pre-requisitos

Antes de comenzar, asegurate de tener:

- [ ] Tabla `WebLeads` creada en Airtable con los campos correctos
- [ ] Table ID de la tabla WebLeads copiado
- [ ] Personal Access Token (PAT) de Airtable con permisos correctos
- [ ] Base ID de tu base de Airtable
- [ ] Sitio ya deployado en Netlify o Vercel (o listo para deployar)

### Campos de la Tabla WebLeads

Tu tabla en Airtable debe tener estos campos:

| Nombre del Campo | Tipo | Configuración |
|-----------------|------|---------------|
| `Timestamp` | Created time | Automático |
| `Nombre` | Single line text | Requerido |
| `Empresa` | Single line text | Opcional |
| `Email` | Email | Requerido |
| `DiaPreferido` | Single select | Opciones: Lunes, Martes, Miércoles, Jueves, Viernes |
| `HorarioPreferido` | Single select | Opciones: 9:00-10:00, 10:00-11:00, etc. |
| `Mensaje` | Long text | Opcional |
| `Origen` | Single line text | Default: "Website armon.ia" |
| `Estado` | Single select | Default: "Nuevo", Opciones: Nuevo, Contactado, Calificado, Cerrado |

### Obtener Credenciales de Airtable

**Base ID y Table ID:**
- Abrir tu base en Airtable
- La URL tendrá este formato: `https://airtable.com/appXXXXXXXXXXXXXX/tblYYYYYYYYYYYYYY/...`
- `appXXXXXXXXXXXXXX` = Base ID
- `tblYYYYYYYYYYYYYY` = Table ID

**Personal Access Token (PAT):**
1. Ir a https://airtable.com/create/tokens
2. Click "Create new token"
3. Nombre: "armon.ia Website Integration"
4. Scopes necesarios:
   - `data.records:read`
   - `data.records:write`
5. Bases: Seleccionar tu base de armon.ia
6. Click "Create token"
7. **COPIAR** el token (solo se muestra una vez)

---

## 🎯 Opción 1: Netlify (Recomendado)

Netlify es la opción recomendada porque ya estás usando Netlify Forms y la integración es más simple.

### Paso 1: Verificar Archivos

Asegurate de tener estos archivos en tu repositorio:

```
website-armonia/
├── netlify/
│   └── functions/
│       └── save-contact.js     ✅ Ya está creado
└── public/
    └── js/
        └── main.js              ✅ Necesita modificación
```

### Paso 2: Configurar Variables de Entorno en Netlify

1. **Ir a tu sitio en Netlify Dashboard:**
   - https://app.netlify.com → Tu sitio

2. **Navegar a configuración:**
   - Site settings → Environment variables

3. **Agregar 3 variables:**

   | Key | Value | Ejemplo |
   |-----|-------|---------|
   | `AIRTABLE_API_KEY` | Tu PAT de Airtable | `patAbCdEfGhIjKlMn...` |
   | `AIRTABLE_BASE_ID` | Tu Base ID | `appA1b2C3d4E5f6G7` |
   | `AIRTABLE_TABLE_ID` | Table ID de WebLeads | `tblX1y2Z3a4B5c6D7` |

4. **Guardar** cada variable

### Paso 3: Modificar Frontend para Usar la Función

Editar `public/js/main.js` para llamar a la función Netlify:

**Encontrar la función `handleFormSubmit` (línea ~217) y reemplazar el bloque de envío:**

```javascript
// ============================
// ANTES (envío a Netlify Forms):
// ============================
try {
    const formData = new FormData(contactForm);

    const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
    });

    if (response.ok) {
        // ...
    }
}

// ============================
// DESPUÉS (envío a Airtable vía función):
// ============================
try {
    // Preparar datos como JSON
    const formData = new FormData(contactForm);
    const data = {
        nombre: formData.get('nombre'),
        empresa: formData.get('empresa'),
        email: formData.get('email'),
        dia: formData.get('dia'),
        hora: formData.get('hora'),
        mensaje: formData.get('mensaje')
    };

    // Enviar a función Netlify
    const response = await fetch('/.netlify/functions/save-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    const result = await response.json();

    if (response.ok && result.success) {
        // Éxito
        showFormFeedback('¡Gracias! Recibimos tu mensaje. Te contactamos pronto.', 'success');
        contactForm.reset();
        // ... resto del código de éxito
    } else {
        throw new Error(result.error || 'Error al enviar formulario');
    }
}
```

### Paso 4: Eliminar Archivos Temporales

**IMPORTANTE:** Antes de hacer commit, eliminar archivos de desarrollo:

```bash
# Eliminar script temporal (si existe con datos reales)
rm public/js/airtable-integration.js

# Eliminar config local (si existe)
rm airtable-config.js
```

### Paso 5: Deploy a Producción

```bash
# 1. Commit cambios
git add .
git commit -m "feat: Integración segura formulario → Airtable (Netlify Function)"

# 2. Push (Netlify redeploya automáticamente)
git push origin main
```

### Paso 6: Probar en Producción

1. **Ir a tu sitio en producción** (tu dominio o URL de Netlify)
2. **Completar el formulario** con datos de prueba
3. **Verificar en Airtable** que se creó el registro
4. **Revisar logs en Netlify:**
   - Functions → save-contact → Ver logs

**Si hay errores:**
- Verificar variables de entorno (nombres exactos)
- Revisar logs de la función en Netlify
- Verificar permisos del PAT en Airtable
- Verificar que Table ID y Base ID sean correctos

---

## 🎯 Opción 2: Vercel

Si preferís deployar en Vercel en lugar de Netlify.

### Paso 1: Verificar Archivos

Asegurate de tener:

```
website-armonia/
├── api/
│   └── save-contact.js     ✅ Ya está creado
└── public/
    └── js/
        └── main.js          ✅ Necesita modificación
```

### Paso 2: Configurar Variables de Entorno en Vercel

1. **Ir a tu proyecto en Vercel Dashboard:**
   - https://vercel.com/dashboard → Tu proyecto

2. **Navegar a configuración:**
   - Settings → Environment Variables

3. **Agregar 3 variables:**

   | Key | Value |
   |-----|-------|
   | `AIRTABLE_API_KEY` | Tu PAT de Airtable |
   | `AIRTABLE_BASE_ID` | Tu Base ID |
   | `AIRTABLE_TABLE_ID` | Table ID de WebLeads |

4. **Environments:** Seleccionar todas (Production, Preview, Development)

5. **Guardar**

### Paso 3: Modificar Frontend

Editar `public/js/main.js`:

```javascript
// Enviar a función Vercel
const response = await fetch('/api/save-contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
});
```

(Resto del código igual que en Netlify, solo cambia el endpoint)

### Paso 4: Deploy

```bash
git add .
git commit -m "feat: Integración segura formulario → Airtable (Vercel Function)"
git push origin main
```

Vercel redeploya automáticamente.

---

## 🧪 Testing Local de Funciones

### Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Navegar al proyecto
cd website-armonia

# Iniciar dev server (incluye funciones)
netlify dev

# El sitio estará en http://localhost:8888
# Las funciones en http://localhost:8888/.netlify/functions/save-contact
```

**Configurar variables locales:**

Crear archivo `.env` en la raíz:

```bash
AIRTABLE_API_KEY=patXXXXXXXXXXXXXXXX
AIRTABLE_BASE_ID=appXXXXXXXXXXXXXX
AIRTABLE_TABLE_ID=tblXXXXXXXXXXXXXX
```

**⚠️ NUNCA commitear `.env` (ya está en .gitignore)**

### Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Navegar al proyecto
cd website-armonia

# Iniciar dev server
vercel dev

# El sitio estará en http://localhost:3000
```

Vercel CLI lee las variables de entorno de tu proyecto en Vercel.

---

## ✅ Checklist Pre-Producción

Antes de publicar, verificar:

### Configuración de Airtable

- [ ] Tabla `WebLeads` creada con campos correctos
- [ ] Personal Access Token (PAT) generado
- [ ] PAT tiene scopes: `data.records:read` y `data.records:write`
- [ ] Base ID y Table ID copiados correctamente

### Netlify/Vercel

- [ ] Variables de entorno configuradas (3 variables)
- [ ] Nombres de variables escritos EXACTAMENTE como:
  - `AIRTABLE_API_KEY`
  - `AIRTABLE_BASE_ID`
  - `AIRTABLE_TABLE_ID`
- [ ] Función serverless deployada (`save-contact.js`)

### Frontend

- [ ] `main.js` modificado para usar función serverless
- [ ] Endpoint correcto (`.netlify/functions/save-contact` o `/api/save-contact`)
- [ ] `airtable-integration.js` ELIMINADO de producción
- [ ] `airtable-config.js` NO commiteado (verificar `.gitignore`)

### Testing

- [ ] Probado localmente con Netlify/Vercel CLI
- [ ] Formulario enviado en producción exitosamente
- [ ] Registro aparece en Airtable con datos correctos
- [ ] Logs de función sin errores
- [ ] Mensaje de éxito se muestra al usuario

### Seguridad

- [ ] API key NO visible en código frontend (verificar DevTools)
- [ ] `.env` en `.gitignore`
- [ ] `airtable-config.js` en `.gitignore`
- [ ] Archivos temporales eliminados de producción

---

## 🐛 Troubleshooting

### Error: "Variables de entorno no configuradas"

**Causa:** Nombres de variables incorrectos o no configuradas.

**Solución:**
1. Verificar nombres EXACTOS en Netlify/Vercel
2. No usar espacios ni caracteres especiales
3. Redeploy después de agregar variables

### Error: "Airtable error: 401 Unauthorized"

**Causa:** API key inválida o sin permisos.

**Solución:**
1. Regenerar PAT en Airtable
2. Verificar scopes correctos
3. Verificar que la base seleccionada sea la correcta
4. Actualizar variable `AIRTABLE_API_KEY`

### Error: "Airtable error: 404 Not Found"

**Causa:** Base ID o Table ID incorrectos.

**Solución:**
1. Revisar URL de Airtable para obtener IDs correctos
2. Actualizar variables `AIRTABLE_BASE_ID` y `AIRTABLE_TABLE_ID`
3. Redeploy

### Error: "422 Unprocessable Entity"

**Causa:** Campos en Airtable no coinciden con los del formulario.

**Solución:**
1. Verificar nombres de campos en Airtable (case-sensitive)
2. Asegurar que campos requeridos no estén vacíos
3. Revisar tipos de campo (email debe ser tipo Email, etc.)

### Formulario se envía pero no aparece en Airtable

**Causa:** Probablemente error en la función que no se está mostrando.

**Solución:**
1. Revisar logs de la función en Netlify/Vercel
2. Probar función directamente con curl:

```bash
curl -X POST https://tu-sitio.com/.netlify/functions/save-contact \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Test",
    "email": "test@example.com",
    "empresa": "",
    "dia": "",
    "hora": "",
    "mensaje": ""
  }'
```

---

## 🔄 Alternativas Sin Código (Más Simples)

Si la implementación con funciones serverless es muy compleja, hay alternativas de terceros que pueden ser más simples (con costo):

### 1. Zapier

**Ventajas:**
- No code, configuración visual
- Confiable y probado
- Muchas integraciones

**Costo:** ~$20/mes

**Setup:**
1. Mantener Netlify Forms en el formulario
2. Crear Zap: Netlify Forms → Airtable
3. Mapear campos

### 2. Make (ex Integromat)

Similar a Zapier pero más económico (~$10/mes).

### 3. FormSpree Pro

**Ventajas:**
- Integración directa con Airtable
- Reemplaza Netlify Forms
- Simple de configurar

**Costo:** ~$10/mes

**Setup:**
1. Crear cuenta en FormSpree
2. Crear form con integración Airtable
3. Cambiar action del form a FormSpree endpoint

---

## 📚 Recursos Adicionales

- [Netlify Functions Docs](https://docs.netlify.com/functions/overview/)
- [Vercel Serverless Functions](https://vercel.com/docs/functions/serverless-functions)
- [Airtable API Docs](https://airtable.com/developers/web/api/introduction)
- [Airtable Personal Access Tokens](https://airtable.com/developers/web/guides/personal-access-tokens)

---

## ✉️ Soporte

Si tenés problemas con la migración, contactar a:

**Email:** hola@armonia.com.ar

---

**🎉 Una vez completada la migración, tu formulario estará 100% seguro y listo para producción!**
