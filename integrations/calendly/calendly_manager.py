"""
Calendly API Manager
Gestión de integraciones con Calendly para automatización de reservas y eventos.

Documentación oficial: https://developer.calendly.com/api-docs
"""

import os
import requests
from typing import Dict, List, Optional, Any
from datetime import datetime, timedelta
from dotenv import load_dotenv

load_dotenv()


class CalendlyManager:
    """Manager para interactuar con la API de Calendly."""

    BASE_URL = "https://api.calendly.com"

    def __init__(self, api_key: Optional[str] = None):
        """
        Inicializa el manager de Calendly.

        Args:
            api_key: Personal Access Token de Calendly. Si no se provee, lee de .env
        """
        self.api_key = api_key or os.getenv("CALENDLY_API_KEY")
        if not self.api_key:
            raise ValueError("CALENDLY_API_KEY no encontrado en .env")

        self.user_uri = os.getenv("CALENDLY_USER_URI")
        self.org_uri = os.getenv("CALENDLY_ORG_URI")

        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }

    def _make_request(self, method: str, endpoint: str, params: Optional[Dict] = None,
                     data: Optional[Dict] = None) -> Dict[str, Any]:
        """
        Hace una request a la API de Calendly.

        Args:
            method: Método HTTP (GET, POST, DELETE, etc.)
            endpoint: Endpoint de la API (ej: "/users/me")
            params: Query parameters
            data: Body data para POST/PUT

        Returns:
            Respuesta JSON de la API
        """
        url = f"{self.BASE_URL}{endpoint}"

        try:
            response = requests.request(
                method=method,
                url=url,
                headers=self.headers,
                params=params,
                json=data,
                timeout=30
            )
            response.raise_for_status()
            return response.json()

        except requests.exceptions.HTTPError as e:
            error_msg = f"Error HTTP {response.status_code}: {response.text}"
            raise Exception(error_msg) from e
        except Exception as e:
            raise Exception(f"Error en request a Calendly: {str(e)}") from e

    # ========================================
    # USER ENDPOINTS
    # ========================================

    def get_current_user(self) -> Dict[str, Any]:
        """
        Obtiene información del usuario actual.

        Returns:
            Información del usuario (email, name, timezone, etc.)
        """
        response = self._make_request("GET", "/users/me")
        return response.get("resource", {})

    # ========================================
    # EVENT TYPES ENDPOINTS
    # ========================================

    def get_event_types(self, user_uri: Optional[str] = None,
                       active: bool = True) -> List[Dict[str, Any]]:
        """
        Obtiene los tipos de eventos (event types) del usuario.

        Args:
            user_uri: URI del usuario (default: usuario actual)
            active: Si True, solo eventos activos

        Returns:
            Lista de event types
        """
        user_uri = user_uri or self.user_uri

        params = {
            "user": user_uri,
            "active": str(active).lower()
        }

        response = self._make_request("GET", "/event_types", params=params)
        return response.get("collection", [])

    def get_event_type(self, event_type_uuid: str) -> Dict[str, Any]:
        """
        Obtiene detalles de un event type específico.

        Args:
            event_type_uuid: UUID del event type

        Returns:
            Detalles del event type
        """
        response = self._make_request("GET", f"/event_types/{event_type_uuid}")
        return response.get("resource", {})

    # ========================================
    # SCHEDULED EVENTS ENDPOINTS
    # ========================================

    def get_scheduled_events(self,
                            organization_uri: Optional[str] = None,
                            user_uri: Optional[str] = None,
                            status: Optional[str] = "active",
                            count: int = 20,
                            min_start_time: Optional[str] = None,
                            max_start_time: Optional[str] = None) -> List[Dict[str, Any]]:
        """
        Obtiene eventos agendados.

        Args:
            organization_uri: URI de la organización
            user_uri: URI del usuario
            status: Estado de los eventos (active, canceled)
            count: Cantidad de eventos a retornar (max 100)
            min_start_time: Fecha/hora mínima en formato ISO 8601
            max_start_time: Fecha/hora máxima en formato ISO 8601

        Returns:
            Lista de eventos agendados
        """
        params = {
            "count": min(count, 100)
        }

        if organization_uri or self.org_uri:
            params["organization"] = organization_uri or self.org_uri
        elif user_uri or self.user_uri:
            params["user"] = user_uri or self.user_uri

        if status:
            params["status"] = status
        if min_start_time:
            params["min_start_time"] = min_start_time
        if max_start_time:
            params["max_start_time"] = max_start_time

        response = self._make_request("GET", "/scheduled_events", params=params)
        return response.get("collection", [])

    def get_event_invitees(self, event_uuid: str) -> List[Dict[str, Any]]:
        """
        Obtiene los invitados de un evento agendado.

        Args:
            event_uuid: UUID del evento

        Returns:
            Lista de invitados con sus datos (nombre, email, respuestas, etc.)
        """
        response = self._make_request("GET", f"/scheduled_events/{event_uuid}/invitees")
        return response.get("collection", [])

    def cancel_event(self, event_uuid: str, reason: Optional[str] = None) -> Dict[str, Any]:
        """
        Cancela un evento agendado.

        Args:
            event_uuid: UUID del evento
            reason: Razón de la cancelación (opcional)

        Returns:
            Respuesta de la API
        """
        data = {}
        if reason:
            data["reason"] = reason

        return self._make_request("POST", f"/scheduled_events/{event_uuid}/cancellation", data=data)

    # ========================================
    # WEBHOOKS ENDPOINTS (Requiere plan pago)
    # ========================================

    def list_webhooks(self, organization_uri: Optional[str] = None,
                     scope: str = "organization") -> List[Dict[str, Any]]:
        """
        Lista webhooks configurados.

        Args:
            organization_uri: URI de la organización
            scope: Scope del webhook (organization, user)

        Returns:
            Lista de webhooks

        Note:
            Requiere plan pago de Calendly
        """
        params = {
            "organization": organization_uri or self.org_uri,
            "scope": scope
        }

        try:
            response = self._make_request("GET", "/webhook_subscriptions", params=params)
            return response.get("collection", [])
        except Exception as e:
            if "upgrade" in str(e).lower() or "premium" in str(e).lower():
                print("⚠️ Webhooks requieren plan pago de Calendly")
                return []
            raise

    def create_webhook(self, url: str, events: List[str],
                      organization_uri: Optional[str] = None,
                      signing_key: Optional[str] = None) -> Dict[str, Any]:
        """
        Crea un nuevo webhook.

        Args:
            url: URL donde Calendly enviará los eventos
            events: Lista de eventos a suscribir (ej: ["invitee.created", "invitee.canceled"])
            organization_uri: URI de la organización
            signing_key: Clave para firmar los webhooks (opcional)

        Returns:
            Webhook creado

        Note:
            Requiere plan pago de Calendly
        """
        data = {
            "url": url,
            "events": events,
            "organization": organization_uri or self.org_uri,
            "scope": "organization"
        }

        if signing_key:
            data["signing_key"] = signing_key

        return self._make_request("POST", "/webhook_subscriptions", data=data)

    def delete_webhook(self, webhook_uuid: str) -> None:
        """
        Elimina un webhook.

        Args:
            webhook_uuid: UUID del webhook
        """
        self._make_request("DELETE", f"/webhook_subscriptions/{webhook_uuid}")

    # ========================================
    # UTILITY METHODS
    # ========================================

    def get_upcoming_events(self, days: int = 7) -> List[Dict[str, Any]]:
        """
        Obtiene eventos agendados en los próximos N días.

        Args:
            days: Cantidad de días hacia adelante

        Returns:
            Lista de eventos próximos
        """
        now = datetime.utcnow()
        max_time = now + timedelta(days=days)

        return self.get_scheduled_events(
            status="active",
            min_start_time=now.isoformat() + "Z",
            max_start_time=max_time.isoformat() + "Z"
        )

    def get_event_summary(self, event: Dict[str, Any]) -> str:
        """
        Genera un resumen legible de un evento.

        Args:
            event: Diccionario con datos del evento

        Returns:
            String con resumen del evento
        """
        name = event.get("name", "Sin nombre")
        start = event.get("start_time", "")
        status = event.get("status", "unknown")

        # Parsear fecha
        if start:
            dt = datetime.fromisoformat(start.replace("Z", "+00:00"))
            start_formatted = dt.strftime("%d/%m/%Y %H:%M")
        else:
            start_formatted = "Fecha desconocida"

        return f"{name} - {start_formatted} ({status})"

    def print_rate_limit_info(self) -> None:
        """Imprime información sobre el rate limit actual."""
        # Hacer una request simple para obtener headers
        response = requests.get(
            f"{self.BASE_URL}/users/me",
            headers=self.headers
        )

        remaining = response.headers.get("x-ratelimit-remaining", "?")
        limit = response.headers.get("x-ratelimit-limit", "?")
        reset = response.headers.get("x-ratelimit-reset", "?")

        print(f"Rate Limit: {remaining}/{limit} requests restantes")
        print(f"Reset en: {reset} segundos")


# Singleton instance
calendly = CalendlyManager()


if __name__ == "__main__":
    """Demo de funcionalidades."""

    print("=== CALENDLY API MANAGER - DEMO ===\n")

    try:
        # 1. Usuario actual
        print("[1] Usuario Actual:")
        user = calendly.get_current_user()
        print(f"   Nombre: {user.get('name')}")
        print(f"   Email: {user.get('email')}")
        print(f"   Timezone: {user.get('timezone')}")
        print(f"   URL: {user.get('scheduling_url')}")
        print()

        # 2. Event types
        print("[2] Tipos de Eventos:")
        event_types = calendly.get_event_types()
        for et in event_types:
            print(f"   - {et.get('name')} ({et.get('duration')} min)")
            print(f"     URL: {et.get('scheduling_url')}")
        print()

        # 3. Eventos próximos
        print("[3] Proximos Eventos (7 dias):")
        upcoming = calendly.get_upcoming_events(days=7)
        if upcoming:
            for event in upcoming:
                print(f"   - {calendly.get_event_summary(event)}")
        else:
            print("   No hay eventos proximos")
        print()

        # 4. Rate limit
        print("[4] Rate Limit:")
        calendly.print_rate_limit_info()
        print()

        print("[OK] Demo completado exitosamente")

    except Exception as e:
        print(f"[ERROR] {e}")
