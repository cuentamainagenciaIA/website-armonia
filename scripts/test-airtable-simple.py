#!/usr/bin/env python3
"""
Script simple para crear registro de prueba en Airtable
"""
import os
import json
import requests
from datetime import datetime

# Leer variables de entorno del archivo .env
def load_env():
    env_path = os.path.join(os.path.dirname(__file__), '.env')
    env_vars = {}

    if os.path.exists(env_path):
        with open(env_path, 'r') as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith('#') and '=' in line:
                    key, value = line.split('=', 1)
                    env_vars[key.strip()] = value.strip()

    return env_vars

# Cargar variables
env = load_env()

API_KEY = env.get('AIRTABLE_API_KEY')
BASE_ID = env.get('AIRTABLE_BASE_ID')
TABLE_ID = env.get('AIRTABLE_TABLE_ID')

print('TEST DE AIRTABLE - Crear registro de prueba\n')

# Verificar credenciales
if not API_KEY:
    print('ERROR: Error: AIRTABLE_API_KEY no encontrada en .env')
    exit(1)

if not BASE_ID:
    print('ERROR: Error: AIRTABLE_BASE_ID no encontrada en .env')
    exit(1)

if not TABLE_ID:
    print('ERROR: Error: AIRTABLE_TABLE_ID no encontrada en .env')
    print('TIP: Necesitás agregar el Table ID de la tabla WebLeads')
    exit(1)

print(f'OK: Credenciales encontradas')
print(f'   Base ID: {BASE_ID}')
print(f'   Table ID: {TABLE_ID}')
print(f'   API Key: {API_KEY[:15]}...\n')

# Datos de prueba
test_data = {
    "Nombre": "María González",
    "Empresa": "Tech Solutions SA",
    "Email": "maria.gonzalez@techsolutions.com.ar",
    "DiaPreferido": "Miércoles",
    "HorarioPreferido": "10:00 - 11:00",
    "Mensaje": "Necesito automatizar el proceso de reportes mensuales. Actualmente nos lleva 5 horas por mes y queremos reducirlo a minutos. ¿Tienen experiencia con este tipo de automatizaciones?",
    "Origen": "TEST - Script Python",
    "Estado": "Nuevo"
}

print('--> Creando registro en Airtable...')
print(f'   Nombre: {test_data["Nombre"]}')
print(f'   Email: {test_data["Email"]}')
print(f'   Empresa: {test_data["Empresa"]}\n')

# Crear registro
url = f'https://api.airtable.com/v0/{BASE_ID}/{TABLE_ID}'
headers = {
    'Authorization': f'Bearer {API_KEY}',
    'Content-Type': 'application/json'
}
payload = {
    'fields': test_data
}

try:
    response = requests.post(url, headers=headers, json=payload)

    if response.status_code == 200:
        data = response.json()
        print('OK: ¡Registro creado exitosamente!\n')
        print(f'Record ID: Record ID: {data["id"]}')
        print(f'Created: Created: {data["createdTime"]}')
        print(f'\nVer: Ver en Airtable:')
        print(f'   https://airtable.com/{BASE_ID}/{TABLE_ID}\n')
        print('EXITO: Test completado!')

    else:
        print(f'ERROR: Error {response.status_code}: {response.text}')

        if response.status_code == 401:
            print('\nTIP: API key inválida o sin permisos')
        elif response.status_code == 404:
            print('\nTIP: Base ID o Table ID incorrectos')
        elif response.status_code == 422:
            print('\nTIP: Campos no coinciden con la tabla')
            print('   Verificá que la tabla tenga todos los campos con nombres exactos')

        exit(1)

except Exception as e:
    print(f'ERROR: Error: {str(e)}')
    exit(1)
