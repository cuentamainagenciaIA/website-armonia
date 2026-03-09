# 🚀 Guía de Deployment: armon.ia → Vercel + Airtable

**Estado:** ✅ Código listo | ⚠️ Airtable pendiente | ❌ No deployado

**Tiempo estimado:** 30-40 minutos

---

## ⚠️ IMPORTANTE: Problema Detectado con Airtable

**Error actual:**
```
Error 422: Unknown field name: "Nombre"
```

**Causa:** La tabla en Airtable con ID `tblq1vjph4T0khcgx` no tiene los campos correctos o no existe.

**Acción requerida:** PRIMERO debes configurar Airtable siguiendo la **FASE 1** antes de hacer el deployment a Vercel.

---

## FASE 1: Configuración de Airtable ⚠️ OBLIGATORIO

### Opción A: Verificar Tabla Existente

1. **Abrir Airtable:** https://airtable.com
2. **Abrir tu base:** ID `appHiJkzYfIwdPCEZ`
   - Ver la URL: `https://airtable.com/appHiJkzYfIwdPCEZ/...`
3. **Buscar tabla con ID:** `tblq1vjph4T0khcgx`
   - Ver URL al abrir cada tabla: `https://airtable.com/appXXX/tblq1vjph4T0khcgx/...`
4. **Verificar campos EXACTOS (case-sensitive):**
   - `Timestamp` (Created time)
   - `Nombre` (Single line text) ← NOT "nombre" or "Name"
   - `Empresa` (Single line text)
   - `Email` (Email)
   - `DiaPreferido` (Single select)
   - `HorarioPreferido` (Single select)
   - `Mensaje` (Long text)
   - `Origen` (Single line text)
   - `Estado` (Single select)

**Si todos los campos están correctos → Continuar a FASE 2**

**Si faltan campos o nombres están mal → Seguir Opción B**

### Opción B: Crear Nueva Tabla

**Seguir la guía completa:** `docs/AIRTABLE_TABLE_SETUP.md`

Pasos rápidos:
1. Crear tabla nueva llamada `WebLeads`
2. Agregar 9 campos con nombres EXACTOS (ver doc)
3. Copiar el nuevo Table ID de la URL
4. Actualizar `.env` con el nuevo Table ID:
   ```bash
   AIRTABLE_TABLE_ID=tbl_NUEVO_ID_AQUI
   ```

### Verificar Token de Airtable

El token actual en `.env`:
```
AIRTABLE_API_KEY=YOUR_AIRTABLE_PAT_HERE
```

**Verificar scopes:**
1. Ir a: https://airtable.com/create/tokens
2. Buscar el token `patZrVW1R87...`
3. Verificar que tiene:
   - ✅ `data.records:read`
   - ✅ `data.records:write`
4. Verificar que tiene acceso a la base `appHiJkzYfIwdPCEZ`

**Si el token no existe o no tiene scopes → Crear uno nuevo:**
- Name: `armon.ia Website Integration`
- Scopes: `data.records:read` + `data.records:write`
- Access: Solo base `appHiJkzYfIwdPCEZ`
- Copiar token y actualizar `.env`

### Test de Airtable

Una vez configurada la tabla, probar la conexión:

```bash
cd website-armonia
python test-airtable-simple.py
```

**Resultado esperado:**
```
OK: Credenciales encontradas
--> Creando registro en Airtable...
EXITO: Registro creado con ID recXXXXXXXXXXXX

TEST EXITOSO: Airtable está funcionando
```

**Si ves este mensaje → Continuar a FASE 2**

**Si hay errores → Verificar:**
- Nombres de campos son EXACTOS (case-sensitive)
- Table ID es correcto
- Token tiene permisos correctos

---

## FASE 2: Preparar Código (✅ YA COMPLETADO)

Los siguientes cambios ya fueron aplicados:

### ✅ Cambio 1: main.js
- **Archivo:** `public/js/main.js` línea 271
- **Cambio:** `/.netlify/functions/save-contact` → `/api/save-contact`
- **Estado:** ✅ COMPLETADO

### ✅ Cambio 2: vercel.json
- **Archivo:** `vercel.json`
- **Cambios:**
  - ✅ Agregado `outputDirectory: "public"`
  - ✅ Agregado configuración de funciones serverless
  - ✅ Eliminado rewrite problemático que enviaba todo a `/public/index.html`
- **Estado:** ✅ COMPLETADO

### ✅ Cambio 3: Función Serverless
- **Archivo:** `api/save-contact.js`
- **Estado:** ✅ Ya estaba correctamente adaptado para Vercel

---

## FASE 3: Deploy a Vercel

### Pre-requisitos

- [ ] Tabla Airtable configurada y probada (FASE 1)
- [ ] Código actualizado (FASE 2 - ya hecho)
- [ ] Cuenta GitHub (para conectar repo)

### Paso 1: Crear Cuenta en Vercel

1. Ir a: https://vercel.com/signup
2. **Sign up con GitHub** (recomendado)
   - Autorizar acceso a Vercel
   - Esto conectará automáticamente tus repositorios

### Paso 2: Import Proyecto

1. **Dashboard de Vercel → "Add New Project"**
2. **Select Git Repository:**
   - Repositorio: `cuentamainagenciaIA/AgenciaIA`
   - Si no aparece, click "Adjust GitHub App Permissions" y dar acceso
3. **Configure Project:**
   - Project Name: `armonia-website` (o el nombre que quieras)
   - Framework Preset: **Other** (no seleccionar nada)
   - Root Directory: **`website-armonia`** ⚠️ CRÍTICO
   - Build Command: (dejar vacío o `echo "Static site"`)
   - Output Directory: `public`
   - Install Command: `npm install`

### Paso 3: Configurar Variables de Entorno ⚠️ IMPORTANTE

**Antes de hacer click en "Deploy"**, agregar estas variables:

En la sección "Environment Variables":

```
AIRTABLE_API_KEY = YOUR_AIRTABLE_PAT_HERE
AIRTABLE_BASE_ID = appHiJkzYfIwdPCEZ
AIRTABLE_TABLE_ID = tblq1vjph4T0khcgx
```

**⚠️ Si creaste una nueva tabla en FASE 1, usar el nuevo Table ID aquí**

**Environments:** Marcar las 3 opciones (Production, Preview, Development)

### Paso 4: Deploy

1. **Click "Deploy"**
2. **Esperar 1-2 minutos** (Vercel construirá y deployará el sitio)
3. **Ver el deployment en progreso:**
   - Building...
   - Deploying...
   - ✅ Success!

### Paso 5: Obtener URL

Una vez completado el deployment:
- Vercel asignará una URL: `armonia-website.vercel.app` (o similar)
- Click en "Visit" para abrir el sitio

---

## FASE 4: Testing y Verificación

### Test 1: Sitio Carga Correctamente

1. **Abrir:** `tu-proyecto.vercel.app`
2. **Verificar:**
   - ✅ La página carga sin errores
   - ✅ Todos los estilos se ven bien
   - ✅ Las imágenes cargan
   - ✅ El scroll funciona suavemente

### Test 2: Consola del Navegador

1. **Abrir DevTools:** Presionar `F12`
2. **Ir a pestaña "Console"**
3. **Buscar mensajes de `airtable-check.js`:**
   ```
   🔍 armon.ia - Verificación de Configuración
   ✅ Función Vercel detectada
   ✅ Variables de entorno configuradas
   ```
4. **Verificar que NO hay errores** (líneas rojas)

### Test 3: Formulario de Contacto

**Llenar formulario con datos de prueba:**
- Nombre: `Test Deploy Vercel`
- Email: `test@example.com`
- Empresa: `Prueba Deployment`
- Día: Seleccionar cualquier día
- Hora: Seleccionar cualquier horario
- Mensaje: `Test de integración Vercel + Airtable en producción`

**Click "Enviar Mensaje"**

**Resultado esperado:**
- ✅ Loading spinner aparece
- ✅ Mensaje de éxito se muestra
- ✅ Formulario se limpia
- ✅ En consola: `✅ Guardado en Airtable: recXXXXXXXXXX`

### Test 4: Verificar en Airtable

1. **Abrir Airtable:** https://airtable.com
2. **Ir a tu base → Tabla WebLeads**
3. **Verificar que aparece el registro:**
   - Nombre: Test Deploy Vercel
   - Email: test@example.com
   - Timestamp: Fecha/hora actual
   - Origen: Website armon.ia
   - Estado: Nuevo
4. **Verificar todos los campos** están completos

### Test 5: Cross-Browser

**Probar en diferentes navegadores/dispositivos:**
- [ ] Chrome Desktop
- [ ] Firefox Desktop
- [ ] Safari (si disponible)
- [ ] Chrome Mobile (DevTools → Toggle device toolbar)
- [ ] Firefox Mobile (DevTools responsive)

### Test 6: Performance

**Lighthouse Audit:**
1. Chrome DevTools → Pestaña "Lighthouse"
2. Categories: Performance, Accessibility, Best Practices, SEO
3. Device: Desktop
4. Click "Analyze page load"

**Scores esperados:**
- Performance: > 90
- Accessibility: > 90
- Best Practices: > 90
- SEO: > 90

---

## FASE 5: Configuración de Dominio (Opcional)

**Si tenés dominio propio (ej: armonia.com.ar):**

### Paso 1: Agregar Dominio en Vercel

1. **Vercel Dashboard → tu proyecto → Settings → Domains**
2. **Click "Add"**
3. **Ingresar dominio:** `armonia.com.ar` (o el que tengas)
4. **Click "Add"**

**Vercel mostrará instrucciones de DNS:**
- Registros A o CNAME que debés agregar
- Típicamente:
  ```
  A    @    → 76.76.21.21
  CNAME www → cname.vercel-dns.com
  ```

### Paso 2: Configurar DNS

1. **Ir al proveedor de tu dominio** (GoDaddy, Namecheap, NIC.ar, etc.)
2. **Panel de control → DNS Management**
3. **Agregar los registros** que Vercel indicó
4. **Guardar cambios**

### Paso 3: Esperar Propagación

- **Tiempo:** 5 minutos - 24 horas (típicamente 10-30 min)
- **Verificar propagación:** https://dnschecker.org/
  - Ingresar tu dominio
  - Ver que los registros A/CNAME aparecen globalmente

### Paso 4: SSL Automático

- Vercel configura SSL automáticamente (Let's Encrypt)
- Esperar ~1 minuto después de DNS propagado
- El sitio será accesible vía HTTPS: `https://armonia.com.ar`

---

## FASE 6: Post-Deployment

### Monitoreo Inmediato (Primeras 24hs)

**Verificar logs en Vercel:**
1. Dashboard → tu proyecto → Logs
2. Buscar errores o problemas
3. Verificar que las funciones serverless ejecutan correctamente

**Revisar Airtable:**
- Verificar que llegan leads reales (si hay tráfico)
- Verificar que todos los campos se guardan correctamente

### Primera Semana

**Opcional - Analytics:**
1. **Google Analytics:**
   - Crear propiedad GA4
   - Agregar script de tracking a `index.html`
2. **Google Search Console:**
   - Verificar propiedad del sitio
   - Enviar sitemap (si aplica)

### Automatizaciones (Futuro)

El setup actual ya permite conectar n8n/Make/Zapier porque:
- ✅ Datos en Airtable (accesible vía API + Webhooks)
- ✅ Campo `Estado` para workflows

**Flujo típico con n8n:**
1. Trigger: Nuevo registro en WebLeads
2. Enviar notificación a Telegram/Slack
3. Agregar a CRM
4. Enviar email automático al lead
5. Actualizar Estado a "Contactado"

**Por ahora:** Solo tener leads en Airtable es suficiente.

---

## 🛟 Troubleshooting

### Error: "Build failed"

**Causa:** Error en configuración de Vercel.

**Solución:**
1. Verificar que Root Directory = `website-armonia`
2. Verificar que Build Command está vacío o es simple
3. Ver logs de build en Vercel

### Error: "Function execution timed out"

**Causa:** Airtable API lenta o no responde.

**Solución:**
1. Verificar que Airtable API está funcionando: https://status.airtable.com/
2. Aumentar timeout en `vercel.json` (ya está en 10s)

### Error: "Unknown field name"

**Causa:** Campos en Airtable no coinciden con código.

**Solución:**
1. Verificar nombres EXACTOS en Airtable (case-sensitive)
2. Re-verificar que la tabla es la correcta
3. Ver `docs/AIRTABLE_TABLE_SETUP.md` para nombres correctos

### Formulario no envía

**Posibles causas:**
1. **Variables de entorno no configuradas** → Vercel → Settings → Environment Variables
2. **Table ID incorrecto** → Verificar en Airtable URL
3. **Token sin permisos** → Recrear token con scopes correctos
4. **Campos mal nombrados en Airtable** → Verificar nombres exactos

**Debug:**
1. Abrir DevTools (F12) → Console
2. Ver errores en rojo
3. Copiar error y buscar en esta guía

### Sitio carga pero sin estilos

**Causa:** Paths incorrectos.

**Solución:**
1. Verificar que `outputDirectory: "public"` en `vercel.json`
2. Re-deployar

---

## ✅ Checklist Final de Deployment

### Pre-Deploy
- [ ] Tabla WebLeads existe en Airtable con campos correctos
- [ ] Test `test-airtable-simple.py` pasa exitosamente
- [ ] Personal Access Token válido con scopes correctos
- [ ] `.env` NO está en git (verificar `.gitignore`)
- [ ] Código actualizado (main.js, vercel.json)

### Deploy
- [ ] Cuenta Vercel creada y conectada a GitHub
- [ ] Proyecto importado con root directory `website-armonia`
- [ ] Variables de entorno configuradas en Vercel
- [ ] Deployment exitoso (status: ✅)
- [ ] URL de Vercel obtenida

### Post-Deploy
- [ ] Web carga en `*.vercel.app`
- [ ] No hay errores en consola del navegador
- [ ] Formulario envía correctamente
- [ ] Registro de prueba aparece en Airtable
- [ ] Todos los campos se guardan correctamente
- [ ] Lighthouse Performance > 90
- [ ] Funciona en móvil
- [ ] SSL activo (HTTPS)

### Opcional
- [ ] Dominio personalizado configurado
- [ ] DNS propagado y funcionando
- [ ] Google Analytics instalado
- [ ] Search Console configurado

---

## 📊 Costos

**Total: $0**
- Vercel Free Tier: ✅ Suficiente para landing page estática
- Airtable Free: ✅ Hasta 1,200 registros/base
- GitHub: ✅ Repos públicos gratuitos

**Límites Vercel Free:**
- Bandwidth: 100 GB/mes
- Serverless Functions: 100 GB-Hrs
- Deployments: Ilimitados

**Para este proyecto:** Con tráfico normal (< 10K visitas/mes), el free tier es más que suficiente.

---

## 📚 Recursos

- [Vercel Documentation](https://vercel.com/docs)
- [Airtable API Reference](https://airtable.com/developers/web/api/introduction)
- [Airtable Table Setup Guide](docs/AIRTABLE_TABLE_SETUP.md)
- [Deployment Checklist (detallado)](DEPLOYMENT_CHECKLIST.md)

---

## 🎯 Próximos Pasos (Después del Deployment)

1. **Monitorear logs** por 48hs
2. **Recibir primeros leads** reales
3. **Configurar notificaciones** (email o Slack cuando llega lead)
4. **Conectar n8n** para automatizaciones
5. **Agregar Google Analytics** para métricas
6. **Optimizar SEO** si es necesario

---

**🚀 ¡Estás listo para deployar!**

**Orden de ejecución:**
1. ⚠️ FASE 1: Configurar Airtable (OBLIGATORIO)
2. ✅ FASE 2: Ya completado
3. 🚀 FASE 3: Deploy a Vercel
4. ✅ FASE 4: Testing completo
5. 🌐 FASE 5: Dominio (opcional)
6. 📊 FASE 6: Monitoreo

---

**Última actualización:** 2026-02-17
**Estado del código:** ✅ Listo para production
**Estado de Airtable:** ⚠️ Requiere configuración
