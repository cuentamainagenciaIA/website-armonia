#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script para crear la tabla WebLeads en Airtable con todos los campos necesarios.
Si la tabla ya existe, verifica su estructura.
"""

import os
import sys
import json
import requests
from dotenv import load_dotenv

# Fix para encoding en Windows
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8')

# Cargar variables de entorno
load_dotenv()

AIRTABLE_API_KEY = os.getenv('AIRTABLE_API_KEY')
AIRTABLE_BASE_ID = os.getenv('AIRTABLE_BASE_ID')

print("=" * 70)
print("CREAR TABLA WEBLEADS EN AIRTABLE")
print("=" * 70)
print()

# Verificar credenciales
if not AIRTABLE_API_KEY or not AIRTABLE_BASE_ID:
    print("❌ ERROR: Faltan credenciales en .env")
    print("   Verifica que AIRTABLE_API_KEY y AIRTABLE_BASE_ID estén configurados")
    exit(1)

print("✅ Credenciales encontradas")
print(f"   Base ID: {AIRTABLE_BASE_ID}")
print(f"   API Key: {AIRTABLE_API_KEY[:20]}...")
print()

# Headers para todas las peticiones
headers = {
    'Authorization': f'Bearer {AIRTABLE_API_KEY}',
    'Content-Type': 'application/json'
}

# =============================================================================
# PASO 1: Obtener metadata de la base (verificar tablas existentes)
# =============================================================================

print("=" * 70)
print("PASO 1: Verificando base de Airtable...")
print("=" * 70)
print()

# Intentar obtener el schema de la base
meta_url = f'https://api.airtable.com/v0/meta/bases/{AIRTABLE_BASE_ID}/tables'

try:
    print(f"📡 GET {meta_url}")
    response = requests.get(meta_url, headers=headers)

    print(f"   Status: {response.status_code}")

    if response.status_code == 200:
        data = response.json()
        tables = data.get('tables', [])

        print(f"✅ Base encontrada con {len(tables)} tabla(s):")
        print()

        for table in tables:
            print(f"   📋 {table['name']}")
            print(f"      ID: {table['id']}")
            print(f"      Campos: {len(table.get('fields', []))}")
            print()

        # Buscar si WebLeads ya existe
        webleads_table = None
        for table in tables:
            if table['name'] == 'WebLeads':
                webleads_table = table
                break

        if webleads_table:
            print("⚠️  La tabla 'WebLeads' YA EXISTE")
            print(f"   ID: {webleads_table['id']}")
            print()
            print("   Campos actuales:")
            for field in webleads_table.get('fields', []):
                print(f"   - {field['name']} ({field['type']})")
            print()

            # Preguntar si actualizar .env con este ID
            table_id = webleads_table['id']
            print(f"✅ Usar este Table ID en .env:")
            print(f"   AIRTABLE_TABLE_ID={table_id}")
            print()

            # Verificar campos necesarios
            field_names = [f['name'] for f in webleads_table.get('fields', [])]
            required_fields = [
                'Timestamp', 'Nombre', 'Empresa', 'Email',
                'DiaPreferido', 'HorarioPreferido', 'Mensaje',
                'Origen', 'Estado'
            ]

            missing_fields = [f for f in required_fields if f not in field_names]

            if missing_fields:
                print("⚠️  FALTAN CAMPOS EN LA TABLA:")
                for field in missing_fields:
                    print(f"   ❌ {field}")
                print()
                print("   SOLUCIÓN: Agregar estos campos manualmente en Airtable")
                print("   Ver: docs/AIRTABLE_TABLE_SETUP.md")
            else:
                print("✅ Todos los campos requeridos están presentes")

            exit(0)

    elif response.status_code == 403:
        print("❌ ERROR 403: Token sin permisos para leer metadata")
        print()
        print("   El token necesita el scope: schema.bases:read")
        print()
        print("   SOLUCIÓN: Crear nuevo token con estos scopes:")
        print("   - data.records:read")
        print("   - data.records:write")
        print("   - schema.bases:read")
        print("   - schema.bases:write (para crear tablas)")
        print()
        print("   Ir a: https://airtable.com/create/tokens")
        exit(1)

    else:
        print(f"❌ ERROR {response.status_code}: {response.text}")
        exit(1)

except Exception as e:
    print(f"❌ ERROR al conectar con Airtable: {e}")
    exit(1)

# =============================================================================
# PASO 2: Crear tabla WebLeads (si no existe)
# =============================================================================

print("=" * 70)
print("PASO 2: Creando tabla WebLeads...")
print("=" * 70)
print()

# Definición de la tabla con todos los campos
table_schema = {
    "name": "WebLeads",
    "description": "Contactos desde formulario web de armon.ia",
    "fields": [
        {
            "name": "Nombre",
            "type": "singleLineText"
        },
        {
            "name": "Empresa",
            "type": "singleLineText"
        },
        {
            "name": "Email",
            "type": "email"
        },
        {
            "name": "DiaPreferido",
            "type": "singleSelect",
            "options": {
                "choices": [
                    {"name": "Lunes"},
                    {"name": "Martes"},
                    {"name": "Miércoles"},
                    {"name": "Jueves"},
                    {"name": "Viernes"}
                ]
            }
        },
        {
            "name": "HorarioPreferido",
            "type": "singleSelect",
            "options": {
                "choices": [
                    {"name": "9:00 - 10:00"},
                    {"name": "10:00 - 11:00"},
                    {"name": "11:00 - 12:00"},
                    {"name": "14:00 - 15:00"},
                    {"name": "15:00 - 16:00"},
                    {"name": "16:00 - 17:00"}
                ]
            }
        },
        {
            "name": "Mensaje",
            "type": "multilineText"
        },
        {
            "name": "Origen",
            "type": "singleLineText"
        },
        {
            "name": "Estado",
            "type": "singleSelect",
            "options": {
                "choices": [
                    {"name": "Nuevo"},
                    {"name": "Contactado"},
                    {"name": "Calificado"},
                    {"name": "Cerrado"}
                ]
            }
        }
    ]
}

create_url = f'https://api.airtable.com/v0/meta/bases/{AIRTABLE_BASE_ID}/tables'

try:
    print(f"📡 POST {create_url}")
    print()
    print("   Creando tabla con 8 campos...")

    response = requests.post(create_url, headers=headers, json=table_schema)

    print(f"   Status: {response.status_code}")
    print()

    if response.status_code == 200:
        data = response.json()
        table_id = data['id']

        print("✅ TABLA CREADA EXITOSAMENTE!")
        print()
        print(f"   Nombre: {data['name']}")
        print(f"   ID: {table_id}")
        print(f"   Campos: {len(data.get('fields', []))}")
        print()

        print("   Campos creados:")
        for field in data.get('fields', []):
            print(f"   ✅ {field['name']} ({field['type']})")
        print()

        print("=" * 70)
        print("PRÓXIMO PASO: Actualizar .env")
        print("=" * 70)
        print()
        print("Agregar esta línea a tu archivo .env:")
        print()
        print(f"AIRTABLE_TABLE_ID={table_id}")
        print()

    elif response.status_code == 403:
        print("❌ ERROR 403: Token sin permisos para crear tablas")
        print()
        print("   El token necesita el scope: schema.bases:write")
        print()
        print("   SOLUCIÓN: Crear nuevo token con estos scopes:")
        print("   - data.records:read")
        print("   - data.records:write")
        print("   - schema.bases:read")
        print("   - schema.bases:write ← NECESARIO PARA CREAR TABLAS")
        print()
        print("   Ir a: https://airtable.com/create/tokens")
        print()
        print("   ALTERNATIVA: Crear la tabla manualmente en Airtable UI")
        print("   Ver guía: docs/AIRTABLE_TABLE_SETUP.md")

    else:
        error_data = response.json() if response.text else {}
        print(f"❌ ERROR {response.status_code}")
        print(f"   {json.dumps(error_data, indent=2)}")

except Exception as e:
    print(f"❌ ERROR al crear tabla: {e}")

print()
print("=" * 70)
