#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script para agregar el campo Timestamp (created time) a la tabla WebLeads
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
AIRTABLE_TABLE_ID = os.getenv('AIRTABLE_TABLE_ID')

print("=" * 70)
print("AGREGAR CAMPO TIMESTAMP A WEBLEADS")
print("=" * 70)
print()

# Verificar credenciales
if not all([AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_ID]):
    print("❌ ERROR: Faltan credenciales en .env")
    exit(1)

print("✅ Credenciales encontradas")
print(f"   Base ID: {AIRTABLE_BASE_ID}")
print(f"   Table ID: {AIRTABLE_TABLE_ID}")
print()

# Headers
headers = {
    'Authorization': f'Bearer {AIRTABLE_API_KEY}',
    'Content-Type': 'application/json'
}

# URL para agregar campo
url = f'https://api.airtable.com/v0/meta/bases/{AIRTABLE_BASE_ID}/tables/{AIRTABLE_TABLE_ID}/fields'

# Definición del campo Timestamp
timestamp_field = {
    "name": "Timestamp",
    "type": "createdTime"
}

try:
    print(f"📡 POST {url}")
    print()
    print("   Agregando campo Timestamp (created time)...")

    response = requests.post(url, headers=headers, json=timestamp_field)

    print(f"   Status: {response.status_code}")
    print()

    if response.status_code == 200:
        data = response.json()
        print("✅ CAMPO TIMESTAMP AGREGADO!")
        print()
        print(f"   Nombre: {data['name']}")
        print(f"   Tipo: {data['type']}")
        print(f"   ID: {data['id']}")
        print()

    else:
        error_data = response.json() if response.text else {}
        print(f"❌ ERROR {response.status_code}")
        print(f"   {json.dumps(error_data, indent=2)}")

except Exception as e:
    print(f"❌ ERROR: {e}")

print("=" * 70)
