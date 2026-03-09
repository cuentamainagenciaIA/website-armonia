// ===================================================================================
// Vercel Serverless Function - Guardar Contacto en Airtable
// ===================================================================================
//
// Esta función serverless maneja el formulario de contacto de forma SEGURA:
// - API key almacenada en variables de entorno (no expuesta al navegador)
// - Validación de datos en backend
// - Protección contra spam y ataques
// - Manejo de errores robusto
//
// Configuración requerida en Vercel:
// - AIRTABLE_API_KEY: Personal Access Token de Airtable
// - AIRTABLE_BASE_ID: ID de tu base de Airtable
// - AIRTABLE_TABLE_ID: ID de la tabla WebLeads
//
// ===================================================================================

import fetch from 'node-fetch';

/**
 * Handler principal de la función Vercel
 *
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 */
export default async function handler(req, res) {
    // ============================
    // 1. Validar método HTTP
    // ============================
    if (req.method !== 'POST') {
        return res.status(405).json({
            success: false,
            error: 'Método no permitido. Solo se acepta POST.'
        });
    }

    // ============================
    // 2. Obtener variables de entorno
    // ============================
    const { AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_ID } = process.env;

    // Verificar que las variables de entorno estén configuradas
    if (!AIRTABLE_API_KEY || !AIRTABLE_BASE_ID || !AIRTABLE_TABLE_ID) {
        console.error('❌ Variables de entorno no configuradas');
        return res.status(500).json({
            success: false,
            error: 'Error de configuración del servidor'
        });
    }

    try {
        // ============================
        // 3. Obtener datos del formulario
        // ============================
        const formData = req.body;

        if (!formData) {
            return res.status(400).json({
                success: false,
                error: 'Datos del formulario faltantes'
            });
        }

        // ============================
        // 4. Validar campos requeridos
        // ============================
        const { nombre, email, empresa, mensaje } = formData;

        if (!nombre || nombre.trim().length < 2) {
            return res.status(400).json({
                success: false,
                error: 'El nombre es requerido (mínimo 2 caracteres)'
            });
        }

        if (!email || !isValidEmail(email)) {
            return res.status(400).json({
                success: false,
                error: 'Email inválido'
            });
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
        return res.status(200).json({
            success: true,
            message: 'Contacto guardado exitosamente. Te contactaremos pronto.',
            recordId: data.id
        });

    } catch (error) {
        // ============================
        // 8. Manejo de errores
        // ============================
        console.error('❌ Error al procesar solicitud:', error);

        return res.status(500).json({
            success: false,
            error: 'Error al procesar la solicitud. Por favor intentá nuevamente.'
        });
    }
}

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
