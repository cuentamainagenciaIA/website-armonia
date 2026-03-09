# 📊 Configuración de Tabla Airtable - WebLeads

Esta guía explica cómo crear y configurar la tabla de Airtable para recibir contactos desde el formulario web de armon.ia.

---

## Paso 1: Crear Nueva Tabla

1. **Abrir tu base de Airtable**
   - Ir a https://airtable.com
   - Abrir la base donde querés guardar los contactos (o crear una nueva)

2. **Agregar nueva tabla**
   - Click en **"+"** junto a las pestañas de tablas
   - O click derecho en pestaña existente → "Add table"
   - Nombre: **`WebLeads`**

---

## Paso 2: Configurar Campos

Eliminar campos por defecto de Airtable y crear estos campos en este orden:

### Campo 1: Timestamp (Automático)

- **Nombre del campo:** `Timestamp`
- **Tipo:** `Created time`
- **Configuración:**
  - Date format: `Local` (o `ISO`)
  - Include time: ✅ Activado
  - Time format: `24 hour` (o `12 hour`)
  - Timezone: `(GMT-03:00) Buenos Aires` (o tu zona horaria)

### Campo 2: Nombre (Requerido)

- **Nombre del campo:** `Nombre`
- **Tipo:** `Single line text`
- **Configuración:**
  - No configuración adicional

### Campo 3: Empresa (Opcional)

- **Nombre del campo:** `Empresa`
- **Tipo:** `Single line text`
- **Configuración:**
  - No configuración adicional

### Campo 4: Email (Requerido)

- **Nombre del campo:** `Email`
- **Tipo:** `Email`
- **Configuración:**
  - No configuración adicional
  - Airtable validará formato automáticamente

### Campo 5: Día Preferido (Opcional)

- **Nombre del campo:** `DiaPreferido`
- **Tipo:** `Single select`
- **Opciones:**
  - `Lunes`
  - `Martes`
  - `Miércoles`
  - `Jueves`
  - `Viernes`
- **Colores:** Asignar colores diferentes a cada opción (opcional)

### Campo 6: Horario Preferido (Opcional)

- **Nombre del campo:** `HorarioPreferido`
- **Tipo:** `Single select`
- **Opciones:**
  - `9:00 - 10:00`
  - `10:00 - 11:00`
  - `11:00 - 12:00`
  - `14:00 - 15:00`
  - `15:00 - 16:00`
  - `16:00 - 17:00`
- **Colores:** Asignar colores diferentes (opcional)

### Campo 7: Mensaje (Opcional)

- **Nombre del campo:** `Mensaje`
- **Tipo:** `Long text`
- **Configuración:**
  - Enable rich text formatting: ❌ Desactivado

### Campo 8: Origen (Automático)

- **Nombre del campo:** `Origen`
- **Tipo:** `Single line text`
- **Configuración:**
  - No configuración adicional
- **Nota:** Este campo se completa automáticamente con "Website armon.ia"

### Campo 9: Estado (Control Interno)

- **Nombre del campo:** `Estado`
- **Tipo:** `Single select`
- **Opciones:**
  - `Nuevo` ← Default
  - `Contactado`
  - `Calificado`
  - `Cerrado`
- **Colores sugeridos:**
  - Nuevo: Azul
  - Contactado: Amarillo
  - Calificado: Verde
  - Cerrado: Gris

---

## Paso 3: Configurar Vista Principal

### Ordenar Tabla

1. **Click en "Sort"** (arriba derecha)
2. **Agregar sort:**
   - Campo: `Timestamp`
   - Dirección: `Z → A` (más recientes primero)

### Filtros (Opcional)

Para ver solo contactos nuevos:
1. **Click en "Filter"**
2. **Agregar filtro:**
   - Campo: `Estado`
   - Condición: `is`
   - Valor: `Nuevo`

### Agrupar (Opcional)

Para agrupar por estado:
1. **Click en "Group"**
2. **Seleccionar campo:** `Estado`

---

## Paso 4: Crear Vistas Adicionales (Opcional)

### Vista "Pendientes"

1. **Duplicar vista Grid** → Nombre: "Pendientes"
2. **Agregar filtro:**
   - `Estado` is `Nuevo`
3. **Ordenar:**
   - `Timestamp` Z → A

### Vista "En Proceso"

1. **Duplicar vista Grid** → Nombre: "En Proceso"
2. **Agregar filtro:**
   - `Estado` is `Contactado`
   - OR `Estado` is `Calificado`
3. **Ordenar:**
   - `Timestamp` Z → A

### Vista "Cerrados"

1. **Duplicar vista Grid** → Nombre: "Cerrados"
2. **Agregar filtro:**
   - `Estado` is `Cerrado`
3. **Ordenar:**
   - `Timestamp` A → Z (más antiguos primero)

---

## Paso 5: Obtener IDs de Airtable

### Base ID

1. **Abrir tu base** en Airtable
2. **Ver la URL** del navegador:
   ```
   https://airtable.com/appA1b2C3d4E5f6G7/tblX1y2Z3a4B5c6D7/viwXXXXXXXXXXXXXX
                        ^^^^^^^^^^^^^^^^
                        Este es tu BASE ID
   ```
3. **Copiar** `appXXXXXXXXXXXXXX` (comienza con `app`)

### Table ID

1. **Con la tabla WebLeads abierta**, ver la URL:
   ```
   https://airtable.com/appA1b2C3d4E5f6G7/tblX1y2Z3a4B5c6D7/viwXXXXXXXXXXXXXX
                                          ^^^^^^^^^^^^^^^^
                                          Este es tu TABLE ID
   ```
2. **Copiar** `tblXXXXXXXXXXXXXX` (comienza con `tbl`)

### Método Alternativo (API Docs)

1. **Ir a** https://airtable.com/developers/web/api/introduction
2. **Seleccionar tu base** en el dropdown
3. **Ver IDs** en la documentación generada

---

## Paso 6: Crear Personal Access Token (PAT)

1. **Ir a** https://airtable.com/create/tokens

2. **Click "Create new token"**

3. **Configurar token:**
   - **Name:** `armon.ia Website Integration`
   - **Scopes:**
     - ✅ `data.records:read`
     - ✅ `data.records:write`
   - **Access:**
     - Seleccionar **solo la base** de armon.ia (no "All current and future bases")

4. **Click "Create token"**

5. **⚠️ COPIAR EL TOKEN INMEDIATAMENTE**
   - Se muestra solo UNA vez
   - Formato: `patAbCdEfGhIjKlMnOpQrStUvWxYz1234567890`
   - Guardar en lugar seguro (1Password, LastPass, etc.)

---

## Paso 7: Guardar Credenciales de Forma Segura

### Para Desarrollo Local

**Crear archivo** `airtable-config.js` (NO commitear):

```javascript
const AIRTABLE_CONFIG = {
    apiKey: 'patXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
    baseId: 'appXXXXXXXXXXXXXX',
    tableId: 'tblXXXXXXXXXXXXXX'
};
```

### Para Producción (Netlify)

**Ir a** Netlify Dashboard → Site settings → Environment variables

**Agregar variables:**
- `AIRTABLE_API_KEY` = `patXXXXXXXXXXXXXXXXXX...`
- `AIRTABLE_BASE_ID` = `appXXXXXXXXXXXXXX`
- `AIRTABLE_TABLE_ID` = `tblXXXXXXXXXXXXXX`

### Para Producción (Vercel)

**Ir a** Vercel Dashboard → Project settings → Environment Variables

**Agregar las mismas 3 variables** que en Netlify.

---

## Paso 8: Configurar Notificaciones (Opcional)

### Notificaciones por Email

1. **En la tabla WebLeads**, click en "Automations" (arriba derecha)
2. **Create automation**
3. **Trigger:** When record created
4. **Action:** Send email
5. **Configurar:**
   - To: `hola@armonia.com.ar`
   - Subject: `Nuevo contacto desde web: {Nombre}`
   - Body:
     ```
     Nuevo contacto recibido:

     Nombre: {Nombre}
     Empresa: {Empresa}
     Email: {Email}
     Día preferido: {DiaPreferido}
     Horario preferido: {HorarioPreferido}
     Mensaje: {Mensaje}

     Origen: {Origen}
     Timestamp: {Timestamp}
     ```

### Notificaciones por Slack (Opcional)

1. **Automation → Create automation**
2. **Trigger:** When record created
3. **Action:** Send Slack message
4. **Conectar tu workspace** de Slack
5. **Configurar mensaje** con campos relevantes

---

## Paso 9: Testing de la Integración

### Test Manual en Airtable

1. **Agregar registro de prueba** manualmente:
   - Nombre: Test User
   - Email: test@example.com
   - Estado: Nuevo
2. **Verificar** que aparece correctamente
3. **Eliminar** el registro de prueba

### Test desde Formulario Web

Ver `docs/AIRTABLE_PRODUCTION.md` sección "Testing Local de Funciones" para probar la integración completa.

---

## 📊 Estructura Final de la Tabla

Una vez configurada, tu tabla debería verse así:

| Timestamp | Nombre | Empresa | Email | DiaPreferido | HorarioPreferido | Mensaje | Origen | Estado |
|-----------|--------|---------|-------|--------------|------------------|---------|--------|--------|
| 2026-02-16 10:30 | Juan Pérez | PyME SA | juan@pyme.com | Martes | 10:00-11:00 | Me interesa... | Website armon.ia | Nuevo |

---

## 🎨 Personalización Adicional (Opcional)

### Campos Extras que Podrías Agregar

- **Teléfono** (Phone number)
- **Ciudad** (Single line text)
- **Industria** (Single select)
- **Presupuesto** (Single select: Bajo, Medio, Alto)
- **Prioridad** (Single select: Baja, Media, Alta, Urgente)
- **Fecha de Contacto** (Date) - para agendar seguimiento
- **Notas Internas** (Long text) - para comentarios del equipo
- **Assigned To** (Collaborator) - asignar a miembro del equipo

### Fórmulas Útiles

**Campo "Días Desde Contacto":**
- Tipo: `Formula`
- Fórmula: `DATETIME_DIFF(NOW(), {Timestamp}, 'days')`

**Campo "Link de Email":**
- Tipo: `Formula`
- Fórmula: `"mailto:" & {Email} & "?subject=Re: Consulta armon.ia"`

---

## 🔍 Troubleshooting

### Error: "Field not found"

**Causa:** Nombre de campo en código no coincide con Airtable.

**Solución:** Verificar que los nombres de campos en Airtable sean EXACTAMENTE:
- `Nombre` (no "Name" ni "nombre")
- `Email` (no "email")
- `DiaPreferido` (no "Dia Preferido")
- etc.

### Error: "Invalid value for select field"

**Causa:** Valor enviado no existe en opciones del Single select.

**Solución:** Verificar que las opciones en Airtable coincidan EXACTAMENTE con las del formulario:
- `Lunes` (no "lunes" ni "Monday")
- `9:00 - 10:00` (con espacios)

### Registros no aparecen en Airtable

**Posibles causas:**
1. Base ID o Table ID incorrectos
2. API key sin permisos
3. Error en función serverless (revisar logs)

**Solución:** Ver `docs/AIRTABLE_PRODUCTION.md` sección Troubleshooting.

---

## ✅ Checklist Final

- [ ] Tabla `WebLeads` creada
- [ ] 9 campos configurados con nombres exactos
- [ ] Vista principal ordenada por Timestamp (Z → A)
- [ ] Filtros y vistas adicionales creadas (opcional)
- [ ] Base ID copiado
- [ ] Table ID copiado
- [ ] Personal Access Token creado
- [ ] Credenciales guardadas de forma segura
- [ ] Notificaciones configuradas (opcional)
- [ ] Registro de prueba creado y funcionando

---

**🎉 ¡Tabla de Airtable lista! Ahora podés continuar con la configuración de la función serverless.**

Siguiente paso: Ver `docs/AIRTABLE_PRODUCTION.md` para implementar la integración segura.

---

## 📚 Recursos

- [Airtable Field Types Reference](https://support.airtable.com/docs/supported-field-types-in-airtable)
- [Airtable API Documentation](https://airtable.com/developers/web/api/introduction)
- [Personal Access Tokens Guide](https://airtable.com/developers/web/guides/personal-access-tokens)
