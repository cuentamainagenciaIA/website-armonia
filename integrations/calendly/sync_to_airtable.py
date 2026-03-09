"""
Script de sincronización: Calendly → Airtable

Sincroniza eventos de Calendly con Airtable para análisis y reportes.
Corre este script con un cron job o Task Scheduler cada hora.

Uso:
    python website-armonia/integrations/calendly/sync_to_airtable.py [--days 30]
"""

import sys
import os
import logging
from datetime import datetime, timezone
from pathlib import Path

# Agregar root al path para imports
sys.path.insert(0, str(Path(__file__).parent.parent.parent.parent))

from website_armonia.integrations.calendly.calendly_manager import calendly
from database.airtable_manager import airtable

# Configurar logging
logging.basicConfig(
    filename='calendly_sync.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)


def sync_events_to_airtable(days: int = 30) -> None:
    """
    Sincroniza eventos de Calendly con Airtable.

    Args:
        days: Cantidad de días hacia adelante para obtener eventos
    """
    print(f"=== Sincronizando eventos de Calendly (próximos {days} días) ===\n")
    logging.info(f"Iniciando sincronización de eventos (próximos {days} días)")

    try:
        # 1. Obtener eventos de Calendly
        print("[1] Obteniendo eventos de Calendly...")
        events = calendly.get_upcoming_events(days=days)
        print(f"    Encontrados: {len(events)} eventos\n")
        logging.info(f"Eventos encontrados: {len(events)}")

        if not events:
            print("    No hay eventos para sincronizar.")
            logging.info("No hay eventos para sincronizar")
            return

        # 2. Para cada evento, obtener invitados y guardar en Airtable
        print("[2] Guardando en Airtable...")

        created_count = 0
        updated_count = 0
        error_count = 0

        for event in events:
            event_uuid = event['uri'].split('/')[-1]

            # Obtener invitados
            try:
                invitees = calendly.get_event_invitees(event_uuid)
            except:
                invitees = []

            # Preparar datos para Airtable
            record = {
                "Event ID": event_uuid,
                "Event Name": event.get('name', 'Sin nombre'),
                "Start Time": event.get('start_time', ''),
                "End Time": event.get('end_time', ''),
                "Status": event.get('status', 'unknown'),
                "Event Type URI": event.get('event_type', ''),
                "Location Type": event.get('location', {}).get('type', 'unknown'),
                "Created At": event.get('created_at', ''),
                "Invitees Count": len(invitees),
                "Synced At": datetime.now(timezone.utc).isoformat()
            }

            # Si hay invitados, agregar info del primero
            if invitees:
                first_invitee = invitees[0]
                record["Guest Name"] = first_invitee.get('name', '')
                record["Guest Email"] = first_invitee.get('email', '')

            try:
                # Buscar si ya existe
                existing = airtable.search("Calendly Events", "Event ID", event_uuid)

                if existing:
                    # Actualizar registro existente
                    airtable.update("Calendly Events", existing[0]['id'], record)
                    print(f"    ↻ Actualizado: {record['Event Name']}")
                    logging.info(f"Evento actualizado: {event_uuid}")
                    updated_count += 1
                else:
                    # Crear nuevo registro
                    airtable.create("Calendly Events", record)
                    print(f"    ✓ Nuevo: {record['Event Name']}")
                    logging.info(f"Evento creado: {event_uuid}")
                    created_count += 1

            except Exception as e:
                print(f"    ✗ Error: {e}")
                logging.error(f"Error procesando evento {event_uuid}: {e}")
                error_count += 1

        print("\n[OK] Sincronización completada\n")
        logging.info(f"Sincronización completada: {created_count} creados, {updated_count} actualizados, {error_count} errores")

        # 3. Mostrar resumen
        print("=== RESUMEN ===")
        active = len([e for e in events if e['status'] == 'active'])
        canceled = len([e for e in events if e['status'] == 'canceled'])

        print(f"Total eventos: {len(events)}")
        print(f"Activos: {active}")
        print(f"Cancelados: {canceled}")
        print(f"\nRegistros creados: {created_count}")
        print(f"Registros actualizados: {updated_count}")
        print(f"Errores: {error_count}")

    except Exception as e:
        print(f"[ERROR] {e}")
        logging.error(f"Error fatal: {e}")
        raise


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Sync Calendly events to Airtable")
    parser.add_argument(
        "--days",
        type=int,
        default=30,
        help="Cantidad de días hacia adelante (default: 30)"
    )

    args = parser.parse_args()
    sync_events_to_airtable(days=args.days)
