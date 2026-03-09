/**
 * Verificación automática de configuración de Airtable
 *
 * Este script verifica si la integración con Airtable está configurada
 * y muestra advertencias útiles en la consola del navegador.
 */

(function() {
    'use strict';

    // Solo ejecutar en desarrollo (localhost)
    const isDevelopment = window.location.hostname === 'localhost' ||
                         window.location.hostname === '127.0.0.1' ||
                         window.location.hostname.includes('netlify.app') ||
                         window.location.hostname.includes('vercel.app');

    if (!isDevelopment) {
        return; // No mostrar mensajes en producción
    }

    // Estilos para mensajes de consola
    const styles = {
        title: 'background: #F97316; color: white; font-size: 14px; font-weight: bold; padding: 8px 12px; border-radius: 4px;',
        success: 'background: #10b981; color: white; font-size: 12px; padding: 6px 10px; border-radius: 3px;',
        warning: 'background: #f59e0b; color: white; font-size: 12px; padding: 6px 10px; border-radius: 3px;',
        error: 'background: #ef4444; color: white; font-size: 12px; padding: 6px 10px; border-radius: 3px;',
        info: 'color: #6b7280; font-size: 11px; font-style: italic;'
    };

    console.log('%c🔍 armon.ia - Verificación de Configuración', styles.title);
    console.log(' ');

    // Verificar si la función serverless está disponible
    checkAirtableFunction();

    /**
     * Verificar disponibilidad de función Netlify
     */
    async function checkAirtableFunction() {
        try {
            // Intentar hacer OPTIONS request (no crea registro)
            const response = await fetch('/.netlify/functions/save-contact', {
                method: 'OPTIONS'
            });

            if (response.status === 405) {
                // 405 Method Not Allowed es esperado (función existe pero no acepta OPTIONS)
                console.log('%c✅ Función Netlify detectada', styles.success);
                console.log('%c   Endpoint: /.netlify/functions/save-contact', styles.info);
                checkAirtableVariables();
            } else if (response.status === 404) {
                console.log('%c⚠️ Función Netlify NO detectada', styles.warning);
                console.log('%c   Endpoint: /.netlify/functions/save-contact', styles.info);
                console.log('%c   Los formularios se guardarán solo en Netlify Forms (backup)', styles.info);
                showSetupInstructions();
            } else {
                console.log('%c⚠️ Función Netlify en estado desconocido', styles.warning);
                console.log('%c   Status:', response.status, styles.info);
            }
        } catch (error) {
            console.log('%c⚠️ No se pudo verificar función Netlify', styles.warning);
            console.log('%c   Error:', error.message, styles.info);
            console.log('%c   Los formularios se guardarán solo en Netlify Forms (backup)', styles.info);
        }
    }

    /**
     * Verificar variables de entorno (intentando enviar datos de prueba vacíos)
     */
    async function checkAirtableVariables() {
        try {
            // Enviar request inválido para ver el tipo de error
            const response = await fetch('/.netlify/functions/save-contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({}) // Datos vacíos
            });

            const result = await response.json();

            if (response.status === 500 && result.error?.includes('configuración')) {
                console.log('%c❌ Variables de entorno NO configuradas', styles.error);
                console.log('%c   Necesitás configurar en Netlify:', styles.info);
                console.log('%c   - AIRTABLE_API_KEY', styles.info);
                console.log('%c   - AIRTABLE_BASE_ID', styles.info);
                console.log('%c   - AIRTABLE_TABLE_ID', styles.info);
                console.log(' ');
                showSetupInstructions();
            } else if (response.status === 400) {
                // Error de validación = función funciona, variables OK
                console.log('%c✅ Variables de entorno configuradas', styles.success);
                console.log('%c   La integración con Airtable está lista', styles.info);
                console.log(' ');
                showTestInstructions();
            } else {
                console.log('%c⚠️ Estado de variables desconocido', styles.warning);
                console.log('%c   Probá enviar el formulario para verificar', styles.info);
            }
        } catch (error) {
            console.log('%c⚠️ No se pudo verificar variables de entorno', styles.warning);
            console.log('%c   Error:', error.message, styles.info);
        }
    }

    /**
     * Mostrar instrucciones de configuración
     */
    function showSetupInstructions() {
        console.log('%c📖 Instrucciones de Setup:', styles.title);
        console.log(' ');
        console.log('%c1. Crear tabla en Airtable:', styles.info);
        console.log('%c   Ver: docs/AIRTABLE_TABLE_SETUP.md', styles.info);
        console.log(' ');
        console.log('%c2. Configurar variables en Netlify:', styles.info);
        console.log('%c   Dashboard → Site settings → Environment variables', styles.info);
        console.log('%c   Agregar: AIRTABLE_API_KEY, AIRTABLE_BASE_ID, AIRTABLE_TABLE_ID', styles.info);
        console.log(' ');
        console.log('%c3. Redeploy el sitio:', styles.info);
        console.log('%c   git push (deploy automático)', styles.info);
        console.log(' ');
        console.log('%c📚 Documentación completa:', styles.info);
        console.log('%c   docs/AIRTABLE_PRODUCTION.md', styles.info);
        console.log(' ');
    }

    /**
     * Mostrar instrucciones de testing
     */
    function showTestInstructions() {
        console.log('%c✅ Todo configurado correctamente!', styles.success);
        console.log(' ');
        console.log('%c🧪 Para probar:', styles.info);
        console.log('%c   1. Completá el formulario con datos de prueba', styles.info);
        console.log('%c   2. Verificá en Airtable que se creó el registro', styles.info);
        console.log('%c   3. Revisá la consola para ver el resultado', styles.info);
        console.log(' ');
    }

    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', styles.info);
    console.log(' ');
})();
