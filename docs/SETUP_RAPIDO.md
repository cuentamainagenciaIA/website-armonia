# ⚡ Setup Rápido - Integración Airtable

## ✅ Lo que ya está implementado

La integración **YA ESTÁ FUNCIONANDO** en el código. Solo necesitás configurar las credenciales.

### Código implementado:

- ✅ `public/js/main.js` - Envía a Airtable Y Netlify Forms (redundancia)
- ✅ `netlify/functions/save-contact.js` - Función serverless segura
- ✅ `netlify.toml` - Configuración de Netlify
- ✅ `public/js/airtable-check.js` - Verificación automática (muestra status en consola)
- ✅ Documentación completa en `docs/`

---

## 🚀 Pasos para Activar (15-20 minutos)

### Paso 1: Crear Tabla en Airtable (10 min)

1. **Abrir Airtable** → Ir a tu base (o crear una nueva)

2. **Crear tabla** llamada `WebLeads`

3. **Agregar campos** (nombres EXACTOS):
   - `Timestamp` (Created time)
   - `Nombre` (Single line text)
   - `Empresa` (Single line text)
   - `Email` (Email)
   - `DiaPreferido` (Single select: Lunes, Martes, Miércoles, Jueves, Viernes)
   - `HorarioPreferido` (Single select: 9:00-10:00, 10:00-11:00, 11:00-12:00, 14:00-15:00, 15:00-16:00, 16:00-17:00)
   - `Mensaje` (Long text)
   - `Origen` (Single line text)
   - `Estado` (Single select: Nuevo, Contactado, Calificado, Cerrado - default: Nuevo)

4. **Copiar IDs** de la URL:
   ```
   https://airtable.com/appXXXXXXXXXXXXXX/tblYYYYYYYYYYYYYY/...
                        ^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^
                        BASE ID           TABLE ID
   ```

5. **Crear Personal Access Token:**
   - Ir a https://airtable.com/create/tokens
   - Create new token → Nombre: "armon.ia Website"
   - Scopes: `data.records:read` + `data.records:write`
   - Access: Seleccionar solo tu base
   - **COPIAR** el token (se muestra una sola vez)

📖 **Guía detallada:** `docs/AIRTABLE_TABLE_SETUP.md`

---

### Paso 2: Configurar Variables en Netlify (5 min)

1. **Ir a Netlify Dashboard:**
   - https://app.netlify.com → Tu sitio

2. **Site settings → Environment variables**

3. **Agregar 3 variables:**

   | Key | Value | Ejemplo |
   |-----|-------|---------|
   | `AIRTABLE_API_KEY` | Tu PAT | `patAbCdEfGhIjKlMn...` |
   | `AIRTABLE_BASE_ID` | Tu Base ID | `appA1b2C3d4E5f6G7` |
   | `AIRTABLE_TABLE_ID` | Tu Table ID | `tblX1y2Z3a4B5c6D7` |

4. **Guardar** cada variable

---

### Paso 3: Deploy (1 min)

```bash
# Commit cambios (si modificaste algo)
git add .
git commit -m "Setup Airtable integration"
git push

# Netlify redeploya automáticamente
```

O simplemente hacer **Trigger deploy** desde Netlify Dashboard si no tenés cambios.

---

### Paso 4: Probar (2 min)

1. **Abrir tu sitio** (URL de Netlify o dominio)

2. **Abrir DevTools** (F12) → Pestaña Console

3. **Verificar mensaje:**
   ```
   🔍 armon.ia - Verificación de Configuración
   ✅ Función Netlify detectada
   ✅ Variables de entorno configuradas
   ```

4. **Completar formulario** con datos de prueba

5. **Verificar en Airtable** que se creó el registro

---

## 🎯 Estado Actual del Sistema

### Sin configurar variables (Estado inicial):

```
Formulario → ❌ Airtable (no configurado)
           → ✅ Netlify Forms (funciona como backup)
           → Usuario: "¡Gracias! Recibimos tu mensaje"
```

### Con variables configuradas (Estado final):

```
Formulario → ✅ Airtable (registro guardado)
           → ✅ Netlify Forms (backup/redundancia)
           → Usuario: "¡Gracias! Recibimos tu mensaje"
```

**En ambos casos el formulario funciona**, pero solo con variables configuradas se guarda en Airtable.

---

## 🧪 Testing Local (Opcional)

Si querés probar localmente antes de deployar:

```bash
# 1. Instalar dependencias
npm install

# 2. Crear .env con credenciales
cp .env.example .env
# Editar .env con tus credenciales

# 3. Iniciar servidor local con funciones
npm run dev

# 4. Abrir http://localhost:8888
# 5. Probar formulario
# 6. Verificar consola y Airtable
```

---

## ✅ Checklist de Verificación

- [ ] Tabla `WebLeads` creada en Airtable con 9 campos
- [ ] Base ID copiado (`appXXXX...`)
- [ ] Table ID copiado (`tblXXXX...`)
- [ ] Personal Access Token creado
- [ ] Variables configuradas en Netlify (3 variables)
- [ ] Sitio redeployado
- [ ] Consola del navegador muestra "✅ Variables configuradas"
- [ ] Formulario enviado exitosamente
- [ ] Registro aparece en Airtable

---

## 🐛 Si algo no funciona

### 1. Revisar consola del navegador (F12)

Debería mostrar:
```
✅ Función Netlify detectada
✅ Variables de entorno configuradas
✅ Todo configurado correctamente!
```

Si muestra errores, seguir las instrucciones que aparecen.

### 2. Revisar logs de Netlify

Netlify Dashboard → Functions → save-contact → Ver logs

### 3. Errores comunes

**Error: "Variables de entorno no configuradas"**
- Verificar nombres EXACTOS (case-sensitive)
- Verificar que no haya espacios extra
- Redeploy después de agregar variables

**Error: "401 Unauthorized"**
- PAT inválido o sin permisos
- Regenerar token en Airtable
- Verificar scopes correctos

**Error: "404 Not Found"**
- Base ID o Table ID incorrectos
- Revisar URL de Airtable
- Copiar IDs de nuevo

---

## 📚 Documentación Completa

Si necesitás más detalles:

- **Crear tabla:** `docs/AIRTABLE_TABLE_SETUP.md`
- **Configuración completa:** `docs/AIRTABLE_PRODUCTION.md`
- **Checklist pre-deploy:** `DEPLOYMENT_CHECKLIST.md`
- **Resumen:** `AIRTABLE_INTEGRATION.md`

---

## 💡 Tip: Empezar Simple

Podés comenzar sin configurar Airtable:
- ✅ Netlify Forms funciona out-of-the-box
- ✅ Recibís emails con los contactos
- ✅ Podés configurar Airtable después cuando tengas tiempo

El código **ya está preparado** para Airtable, solo esperando las credenciales.

---

## 📞 Soporte

**Email:** hola@armonia.com.ar

---

**🎉 ¡Todo listo! El código está implementado, solo falta configurar las credenciales.**
