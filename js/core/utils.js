// ============================================
// FUNCIONES UTILITARIAS
// ============================================

const Utils = {
    // Generar contraseña aleatoria
    generateRandomPassword(length = 12) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';
        let password = '';
        for (let i = 0; i < length; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return password;
    },

    // Formatear fechas
    formatDate(dateString, options = {}) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        const defaultOptions = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('es-ES', { ...defaultOptions, ...options });
    },

    // Formatear fecha corta
    formatShortDate(dateString) {
        return this.formatDate(dateString, { 
            day: '2-digit', 
            month: 'short', 
            year: 'numeric' 
        });
    },

    // Validar email
    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validar archivo
    validateFile(file, maxSize = 10 * 1024 * 1024, allowedTypes = ['.pdf', '.doc', '.docx']) {
        if (!file) return { valid: false, error: 'No se seleccionó ningún archivo' };
        
        // Validar tamaño
        if (file.size > maxSize) {
            return { 
                valid: false, 
                error: `El archivo es demasiado grande. Máximo: ${maxSize / (1024 * 1024)}MB` 
            };
        }

        // Validar tipo
        const fileExt = '.' + file.name.split('.').pop().toLowerCase();
        if (!allowedTypes.includes(fileExt)) {
            return { 
                valid: false, 
                error: `Tipo de archivo no permitido. Permitidos: ${allowedTypes.join(', ')}` 
            };
        }

        return { valid: true, error: null };
    },

    // Capitalizar texto
    capitalize(text) {
        return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    },

    // Limpiar texto para uso en nombres de archivo
    sanitizeFilename(text) {
        return text.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    },

    // Calcular días restantes
    calculateDaysRemaining(dateString) {
        const targetDate = new Date(dateString);
        const today = new Date();
        const diffTime = targetDate - today;
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    },

    // Convertir objeto a query string
    objectToQueryString(obj) {
        return Object.keys(obj)
            .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
            .join('&');
    },

    // Debounce para evitar múltiples llamadas
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

window.Utils = Utils;