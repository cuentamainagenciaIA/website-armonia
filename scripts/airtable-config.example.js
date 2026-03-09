// ===================================================================================
// Plantilla de Configuración de Airtable
// ===================================================================================
//
// Instrucciones:
// 1. Copiar este archivo como: airtable-config.js
// 2. Completar con tus credenciales reales
// 3. NUNCA commitear airtable-config.js (está en .gitignore)
//
// ===================================================================================

const AIRTABLE_CONFIG = {
    // Personal Access Token (PAT) de Airtable
    // Obtener en: https://airtable.com/create/tokens
    // Scopes necesarios: data.records:read, data.records:write
    apiKey: 'TU_PAT_AQUI',

    // Base ID de tu base de Airtable
    // Encontrar en la URL cuando abrís tu base: https://airtable.com/appXXXXXXXXXXXXXX/...
    baseId: 'TU_BASE_ID_AQUI',

    // Table ID de la tabla WebLeads
    // Encontrar en la URL cuando abrís la tabla: https://airtable.com/appXXXX/tblYYYYYYYYYYYYYY/...
    tableId: 'TU_TABLE_ID_AQUI'
};

// Ejemplo con valores reales (REEMPLAZAR):
// const AIRTABLE_CONFIG = {
//     apiKey: 'patAbCdEfGhIjKlMnOpQrStUvWxYz1234567890',
//     baseId: 'appA1b2C3d4E5f6G7',
//     tableId: 'tblX1y2Z3a4B5c6D7'
// };
