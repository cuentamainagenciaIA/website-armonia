# Integración Calendly - Agencia IA

Documentación completa de la integración con Calendly API para automatización de reservas y eventos.

---

## Estado Actual

✅ **Token de acceso configurado y funcionando**
✅ **Módulo Python funcional** (`calendly_manager.py`)
✅ **Rate Limit**: 500 requests/minuto

---

## Configuración

### 1. Credenciales

Las credenciales ya están configuradas en `.env`:

```ini
CALENDLY_API_KEY=eyJra...          # Personal Access Token
CALENDLY_USER_URI=https://api...   # URI del usuario
CALENDLY_ORG_URI=https://api...    # URI de la organización
```

### 2. Instalación de dependencias

```bash
pip install requests python-dotenv
```

### 3. Uso básico

```python
from website_armonia.integrations.calendly.calendly_manager import calendly

# Obtener información del usuario
user = calendly.get_current_user()
print(user['name'])  # armon-ia

# Ver tipos de eventos configurados
event_types = calendly.get_event_types()
for et in event_types:
    print(f"{et['name']} - {et['scheduling_url']}")

# Ver eventos próximos (7 días)
upcoming = calendly.get_upcoming_events(days=7)
for event in upcoming:
    print(calendly.get_event_summary(event))
```

---

## Información de la Cuenta

**Usuario**: armon-ia
**Email**: cuentamainagencia@gmail.com
**Timezone**: America/Argentina/Buenos_Aires
**URL Pública**: https://calendly.com/armon-ia

**Event Types Activos:**
- **"Reunión de 45 minutos"** (slug: `30min`)
  - Duración: 45 minutos
  - Ubicación: Google Meet
  - URL: https://calendly.com/armon-ia/30min
  - Color: #ffa600
  - Pregunta personalizada: "Please share anything that will help prepare for our meeting."

---

## Endpoints Disponibles

### Usuario

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/users/me` | Información del usuario actual |

### Event Types

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/event_types` | Lista de tipos de eventos |
| GET | `/event_types/{uuid}` | Detalles de un event type |

### Eventos Agendados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/scheduled_events` | Lista de eventos agendados |
| GET | `/scheduled_events/{uuid}/invitees` | Invitados de un evento |
| POST | `/scheduled_events/{uuid}/cancellation` | Cancelar un evento |

### Webhooks (⚠️ Requiere plan pago)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/webhook_subscriptions` | Lista de webhooks |
| POST | `/webhook_subscriptions` | Crear webhook |
| DELETE | `/webhook_subscriptions/{uuid}` | Eliminar webhook |

---

## Sincronización con Airtable

### Configuración de la Tabla

Crear tabla "Calendly Events" en Airtable con los siguientes campos:

- `Event ID` (Single line text, Primary)
- `Event Name` (Single line text)
- `Start Time` (Date)
- `End Time` (Date)
- `Status` (Single select: active, canceled)
- `Guest Name` (Single line text)
- `Guest Email` (Email)
- `Location Type` (Single line text)
- `Event Type URI` (URL)
- `Invitees Count` (Number)
- `Created At` (Date)
- `Synced At` (Date)

### Uso del Script de Sincronización

```bash
# Sincronizar eventos de los próximos 30 días
python website-armonia/integrations/calendly/sync_to_airtable.py --days 30

# Sincronizar solo próxima semana
python website-armonia/integrations/calendly/sync_to_airtable.py --days 7
```

### Automatización

#### Opción 1: Cron (Linux/Mac)

```bash
# Ejecutar cada hora
0 * * * * cd /ruta/a/Agencia\ IA && python website-armonia/integrations/calendly/sync_to_airtable.py --days 30
```

#### Opción 2: Task Scheduler (Windows)

1. Abrir Task Scheduler
2. Crear nueva tarea
3. Trigger: Cada 1 hora
4. Acción: Ejecutar script
   ```batch
   cd C:\Users\NicMax\Agencia IA
   python website-armonia\integrations\calendly\sync_to_airtable.py --days 30
   ```

#### Opción 3: Manual

```bash
cd website-armonia/integrations/calendly
python sync_to_airtable.py --days 30
```

---

## Automatizaciones Posibles

### ✅ Con Plan Actual (Básico/Gratis)

#### 1. Sincronización con Airtable
**Qué hace**: Cada hora, revisar nuevos eventos agendados y guardarlos en Airtable.

**Beneficio**: Centralizar todos los eventos en tu base de datos para análisis y reportes.

---

#### 2. Notificaciones a Slack/WhatsApp
**Qué hace**: Cuando se agenda un evento, enviar notificación al equipo.

**Implementación**: Script que corre cada 5 minutos, detecta nuevos eventos y envía mensaje.

**Beneficio**: El equipo se entera inmediatamente de nuevas reservas.

---

#### 3. Dashboard de Métricas
**Qué hace**: Dashboard con métricas de reservas (total, cancelaciones, horarios más populares).

**Beneficio**: Visibilidad sobre el uso de Calendly y comportamiento de clientes.

---

#### 4. Recordatorios Personalizados
**Qué hace**: Enviar recordatorios personalizados 24h antes del evento.

**Beneficio**: Reducir no-shows con recordatorios customizados.

---

### 🔒 Con Plan Pago (Premium/Pro)

#### Webhooks en Tiempo Real
**Qué hace**: Recibir notificaciones instantáneas cuando alguien agenda o cancela.

**Eventos disponibles**:
- `invitee.created` - Nuevo evento agendado
- `invitee.canceled` - Evento cancelado
- `routing_form_submission.created` - Formulario de routing completado

**Beneficio**: Reaccionar instantáneamente sin hacer polling cada X minutos.

---

## Integración con la Web Actual

La página `website-armonia/public/index.html` ya tiene el widget de Calendly integrado:

```html
<!-- Script (línea 65) -->
<script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>

<!-- Widget inline (líneas 546-557) -->
<div
    class="calendly-inline-widget"
    data-url="https://calendly.com/cuentamainagencia/30min?hide_gdpr_banner=1&primary_color=F97316"
    style="min-width:320px;height:700px;">
</div>
```

### Posibles Mejoras al Widget

1. **Prefill de datos** (si el usuario ya llenó un formulario):
   ```html
   data-url="https://calendly.com/armon-ia/30min?name=Juan&email=juan@example.com"
   ```

2. **UTM tracking**:
   ```html
   data-url="https://calendly.com/armon-ia/30min?utm_source=website&utm_campaign=contacto"
   ```

3. **Popup modal** en vez de inline:
   ```javascript
   Calendly.initPopupWidget({
     url: 'https://calendly.com/armon-ia/30min'
   });
   ```

---

## Limitaciones Actuales

❌ **Webhooks**: Requieren plan pago (Premium o superior)
❌ **Multiple event types editing**: Solo lectura via API
❌ **Customización del calendario**: No se puede cambiar diseño via API
✅ **Lectura de eventos**: Completamente funcional
✅ **Cancelación de eventos**: Funcional
✅ **Obtener invitados**: Funcional

---

## Próximos Pasos Recomendados

### Corto Plazo (Sin cambiar plan)
1. ✅ Crear script de sincronización con Airtable
2. ✅ Dashboard de métricas en Python (o Streamlit)
3. ✅ Script de recordatorios automáticos

### Mediano Plazo (Considerar upgrade)
1. Activar webhooks para automatizaciones en tiempo real
2. Integrar con CRM/Email marketing
3. Crear pipeline completo de ventas

---

## Documentación Oficial

- [Calendly API Reference](https://developer.calendly.com/api-docs/YXBpOjM5NQ-calendly-api)
- [Getting Started](https://developer.calendly.com/getting-started)
- [Webhooks Guide](https://developer.calendly.com/receive-data-from-scheduled-events-in-real-time-with-webhook-subscriptions)
- [Authentication](https://developer.calendly.com/how-to-authenticate-with-personal-access-tokens)

---

## Archivos en esta Carpeta

- `calendly_manager.py` - Manager principal de la API de Calendly
- `sync_to_airtable.py` - Script de sincronización Calendly → Airtable
- `README.md` - Esta documentación
- `.env.example` - Template de variables de entorno

---

**Última actualización**: 2026-02-18
