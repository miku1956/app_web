// ============================================
// CONFIGURACIÓN GLOBAL
// ============================================

// Configuración de Supabase
const SUPABASE_CONFIG = {
    URL: 'https://jhubijlwspqjfczngvnr.supabase.co',
    ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpodWJpamx3c3BxamZjem5ndm5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMwOTMzMjUsImV4cCI6MjA3ODY2OTMyNX0.bhkI-cQsnQ55CTgRiOuMm4pi1lAnwwgPlZAqqXkUGkI'
};

// Configuración de la aplicación
const APP_CONFIG = {
    version: '1.0.0',
    institution: 'IESTP Huancayo',
    minPasswordLength: 6,
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedFileTypes: ['.pdf', '.doc', '.docx', '.zip']
};

// Inicializar Supabase
const supabase = window.supabase.createClient(SUPABASE_CONFIG.URL, SUPABASE_CONFIG.ANON_KEY);

// Exportar configuración
window.AppConfig = APP_CONFIG;
window.supabaseClient = supabase;