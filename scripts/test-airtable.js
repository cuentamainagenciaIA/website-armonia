/**
 * Script de prueba para Airtable
 *
 * Crea un registro de prueba en la tabla WebLeads
 *
 * Uso:
 *   node test-airtable.js
 *
 * Pre-requisitos:
 *   - npm install node-fetch@2
 *   - Configurar variables de entorno en .env
 */

require('dotenv').config();
const fetch = require('node-fetch');

// Datos de prueba (info random)
const testData = {
    Nombre: 'María González',
    Empresa: 'Tech Solutions SA',
    Email: 'maria.gonzalez@techsolutions.com.ar',
    DiaPreferido: 'Miércoles',
    HorarioPreferido: '10:00 - 11:00',
    Mensaje: 'Necesito automatizar el proceso de reportes mensuales. Actualmente nos lleva 5 horas por mes y queremos reducirlo a minutos. ¿Tienen experiencia con este tipo de automatizaciones?',
    Origen: 'TEST - Script de prueba',
    Estado: 'Nuevo'
};

async function testAirtable() {
    console.log('🧪 Iniciando test de Airtable...\n');

    // Verificar variables de entorno
    const apiKey = process.env.AIRTABLE_API_KEY;
    const baseId = process.env.AIRTABLE_BASE_ID;
    const tableId = process.env.AIRTABLE_TABLE_ID;

    if (!apiKey || !baseId || !tableId) {
        console.error('❌ Error: Variables de entorno no configuradas');
        console.log('\nAsegurate de tener un archivo .env con:');
        console.log('  AIRTABLE_API_KEY=...');
        console.log('  AIRTABLE_BASE_ID=...');
        console.log('  AIRTABLE_TABLE_ID=...');
        process.exit(1);
    }

    console.log('✅ Variables de entorno encontradas');
    console.log(`   Base ID: ${baseId}`);
    console.log(`   Table ID: ${tableId}`);
    console.log(`   API Key: ${apiKey.substring(0, 10)}...`);
    console.log('');

    // Preparar datos
    const url = `https://api.airtable.com/v0/${baseId}/${tableId}`;
    const record = {
        fields: testData
    };

    console.log('📤 Enviando registro de prueba a Airtable...');
    console.log('   Datos:', JSON.stringify(testData, null, 2));
    console.log('');

    try {
        // Enviar a Airtable
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(record)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Airtable error (${response.status}): ${JSON.stringify(errorData)}`);
        }

        const data = await response.json();

        console.log('✅ ¡Registro creado exitosamente!');
        console.log('');
        console.log('📊 Detalles del registro:');
        console.log(`   Record ID: ${data.id}`);
        console.log(`   Created: ${data.createdTime}`);
        console.log('');
        console.log('🔍 Verificá en Airtable:');
        console.log(`   https://airtable.com/${baseId}/${tableId}`);
        console.log('');
        console.log('✨ Test completado exitosamente!');

        return data;

    } catch (error) {
        console.error('❌ Error al crear registro:', error.message);
        console.log('');
        console.log('💡 Posibles causas:');
        console.log('   - API key inválida o sin permisos');
        console.log('   - Base ID o Table ID incorrectos');
        console.log('   - Campos en Airtable no coinciden (nombres case-sensitive)');
        console.log('   - Red o firewall bloqueando la conexión');
        console.log('');
        console.log('📖 Ver documentación: docs/AIRTABLE_PRODUCTION.md');
        process.exit(1);
    }
}

// Ejecutar test
testAirtable()
    .then(() => {
        console.log('🎉 Test finalizado');
        process.exit(0);
    })
    .catch((error) => {
        console.error('💥 Error inesperado:', error);
        process.exit(1);
    });
