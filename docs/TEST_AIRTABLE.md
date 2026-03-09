# 🧪 Test de Integración Airtable

Script para probar la integración con Airtable creando un registro de prueba.

---

## 📋 Pre-requisitos

1. **Tabla creada en Airtable** con campos correctos
2. **Credenciales obtenidas** (API Key, Base ID, Table ID)
3. **Archivo .env configurado**

---

## ⚡ Ejecución Rápida

```bash
# 1. Instalar dependencias (primera vez)
cd website-armonia
npm install

# 2. Configurar .env con tus credenciales
cp .env.example .env
# Editar .env con tus valores reales

# 3. Ejecutar test
npm run test:airtable
```

---

## 📝 Ejemplo de .env

```bash
AIRTABLE_API_KEY=patAbCdEfGhIjKlMnOpQrStUvWxYz1234567890
AIRTABLE_BASE_ID=appA1b2C3d4E5f6G7
AIRTABLE_TABLE_ID=tblX1y2Z3a4B5c6D7
```

---

## ✅ Resultado Esperado

```
🧪 Iniciando test de Airtable...

✅ Variables de entorno encontradas
   Base ID: appA1b2C3d4E5f6G7
   Table ID: tblX1y2Z3a4B5c6D7
   API Key: patAbCdEfG...

📤 Enviando registro de prueba a Airtable...
   Datos: {
     "Nombre": "María González",
     "Empresa": "Tech Solutions SA",
     "Email": "maria.gonzalez@techsolutions.com.ar",
     ...
   }

✅ ¡Registro creado exitosamente!

📊 Detalles del registro:
   Record ID: recXXXXXXXXXXXXXX
   Created: 2026-02-16T...

🔍 Verificá en Airtable:
   https://airtable.com/appXXXX/tblYYYY

✨ Test completado exitosamente!
🎉 Test finalizado
```

---

## 🐛 Si hay errores

### Error: "Variables de entorno no configuradas"

**Causa:** Falta archivo `.env` o está mal configurado

**Solución:**
```bash
# Crear .env desde template
cp .env.example .env

# Editar con tus credenciales reales
# Usar editor de texto o VS Code
```

### Error: "401 Unauthorized"

**Causa:** API key inválida o sin permisos

**Solución:**
1. Ir a https://airtable.com/create/tokens
2. Regenerar token
3. Verificar scopes: `data.records:read` + `data.records:write`
4. Actualizar `AIRTABLE_API_KEY` en `.env`

### Error: "404 Not Found"

**Causa:** Base ID o Table ID incorrectos

**Solución:**
1. Abrir tabla en Airtable
2. Copiar IDs de la URL:
   ```
   https://airtable.com/appXXXXXXXXXXXXXX/tblYYYYYYYYYYYYYY
                        ^^^^^^^^^^^^^^^^  ^^^^^^^^^^^^^^^^
                        BASE ID           TABLE ID
   ```
3. Actualizar `.env`

### Error: "422 Unprocessable Entity"

**Causa:** Campos en Airtable no coinciden

**Solución:**
1. Verificar que la tabla tenga TODOS los campos
2. Nombres EXACTOS (case-sensitive):
   - `Nombre` (no "nombre" ni "Name")
   - `Email` (no "email")
   - `DiaPreferido` (no "Dia Preferido")
   - etc.
3. Ver: `docs/AIRTABLE_TABLE_SETUP.md`

---

## 📊 Datos del Registro de Prueba

El script crea un contacto ficticio:

```javascript
{
    Nombre: 'María González',
    Empresa: 'Tech Solutions SA',
    Email: 'maria.gonzalez@techsolutions.com.ar',
    DiaPreferido: 'Miércoles',
    HorarioPreferido: '10:00 - 11:00',
    Mensaje: 'Necesito automatizar el proceso de reportes mensuales...',
    Origen: 'TEST - Script de prueba',
    Estado: 'Nuevo'
}
```

---

## 🔧 Modificar Datos de Prueba

Editar `test-airtable.js` líneas 18-26:

```javascript
const testData = {
    Nombre: 'Tu Nombre',
    Empresa: 'Tu Empresa',
    Email: 'tu@email.com',
    // ... etc
};
```

---

## 🎯 Próximos Pasos Después del Test

Si el test es exitoso:

1. ✅ Tabla configurada correctamente
2. ✅ Credenciales válidas
3. ✅ API key con permisos
4. ✅ **Listo para configurar en Netlify**

**Siguiente paso:** Configurar variables de entorno en Netlify Dashboard

Ver: `SETUP_RAPIDO.md` → Paso 2

---

## 🗑️ Limpiar Registros de Prueba

Después de probar:

1. Abrir Airtable
2. Buscar registros con `Origen: "TEST - Script de prueba"`
3. Seleccionar y eliminar

O agregar un filtro en la vista para ocultarlos.

---

## 📚 Documentación Relacionada

- **Crear tabla:** `docs/AIRTABLE_TABLE_SETUP.md`
- **Setup completo:** `SETUP_RAPIDO.md`
- **Troubleshooting:** `docs/AIRTABLE_PRODUCTION.md`

---

**💡 Tip:** Podés ejecutar este test tantas veces como quieras. Cada ejecución crea un nuevo registro en Airtable.
