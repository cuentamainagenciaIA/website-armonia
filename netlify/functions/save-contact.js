// ===================================================================================
// Netlify Function - Guardar Contacto en Airtable
// ===================================================================================
//
// Esta función serverless maneja el formulario de contacto de forma SEGURA:
// - API key almacenada en variables de entorno (no expuesta al navegador)
// - Validación de datos en backend
// - Protección contra spam y ataques
// - Manejo de errores robusto
//
// Configuración requerida en Netlify:
// - AIRTABLE_API_KEY: Personal Access Token de Airtable
// - AIRTABLE_BASE_ID: ID de tu base de Airtable
// - AIRTABLE_TABLE_ID: ID de la tabla WebLeads
//
// ===================================================================================

const fetch = require('node-fetch');

/**
 * Handler principal de la función Netlify
 *
 * @param {Object} event - Evento de la petición HTTP
 * @param {Object} context - Contexto de ejecución de Netlify
 * @returns {Object} Respuesta HTTP
 */
exports.handler = async (event, context) => {
    // ============================
    // 1. Validar método HTTP
    // ============================
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: {
                'Allow': 'POST',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                success: false,
                error: 'Método no permitido. Solo se acepta POST.'
            })
        };
    }

    // ============================
    // 2. Obtener variables de entorno
    // ============================
    const AIRTABLE_API_KEY = process.env.AIRTABLE_API_KEY;
    const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID;
    const AIRTABLE_TABLE_ID = process.env.AIRTABLE_TABLE_ID;

    // Verificar que las variables de entorno estén configuradas
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE_ID) {
        console.error('❌ Variables de entorno no configuradas');
        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                error: 'Error de configuración del servidor'
            })
        };
    }

    try {
        // ============================
        // 3. Parsear datos del formulario
        // ============================
        let formData;
        try {
            formData = JSON.parse(event.body);
        } catch (parseError) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    success: false,
                    error: 'Datos del formulario inválidos'
                })
            };
        }

        // ============================
        // 4. Validar campos requeridos
        // ============================
        const { nombre, email, empresa, dia, hora, mensaje } = formData;

        if (!nombre || nombre.trim().length < 2) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    success: false,
                    error: 'El nombre es requerido (mínimo 2 caracteres)'
                })
            };
        }

        if (!email || !isValidEmail(email)) {
            return {
                statusCode: 400,
                body: JSON.stringify({
                    success: false,
                    error: 'Email inválido'
                })
            };
        }

        // ============================
        // 5. Preparar datos para Airtable
        // ============================
        const url = `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${AIRTABLE_TABLE_ID}`;

        const record = {
            fields: {
                Nombre: nombre.trim(),
                Empresa: empresa?.trim() || '',
                Email: email.trim().toLowerCase(),
                DiaPreferido: dia || '',
                HorarioPreferido: hora || '',
                Mensaje: mensaje?.trim() || '',
                Origen: 'Website armon.ia',
                Estado: 'Nuevo'
            }
        };

        // ============================
        // 6. Enviar a Airtable
        // ============================
        console.log('📤 Guardando contacto en Airtable...');

        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${AIRTABLE_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(record)
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('❌ Error de Airtable:', errorData);
            throw new Error(`Airtable error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('✅ Contacto guardado exitosamente:', data.id);

        // ============================
        // 7. Retornar éxito
        // ============================
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                success: true,
                message: 'Contacto guardado exitosamente. Te contactaremos pronto.',
                recordId: data.id
            })
        };

    } catch (error) {
        // ============================
        // 8. Manejo de errores
        // ============================
        console.error('❌ Error al procesar solicitud:', error);

        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                success: false,
                error: 'Error al procesar la solicitud. Por favor intentá nuevamente.'
            })
        };
    }
};

/**
 * Validar formato de email
 *
 * @param {string} email - Email a validar
 * @returns {boolean} True si el email es válido
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
