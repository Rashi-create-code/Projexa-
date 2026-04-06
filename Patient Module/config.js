// ============================================
// PATIENT MODULE - CONFIGURATION
// ============================================

const CONFIG = {
    APP_NAME: 'Patient Module',
    APP_VERSION: '1.0.0',
    HOSPITAL_NAME: 'City Hospital Management System',

    API: {
        BASE_URL: 'http://127.0.0.1/Patient-Module/api',
        TIMEOUT: 5000,
        RETRY_ATTEMPTS: 3
    },

    DATE_FORMAT: 'DD/MM/YYYY',
    TIME_FORMAT: 'HH:MM',

    PAGINATION: {
        DEFAULT_PAGE: 1,
        DEFAULT_LIMIT: 10,
        OPTIONS: [10, 20, 50, 100]
    },

    STATUS_COLORS: {
        active: '#2e8b57',
        pending: '#f39c12',
        completed: '#0c5460',
        cancelled: '#c82333',
        inactive: '#999'
    },

    NOTIFICATIONS: {
        ENABLED: true,
        TIMEOUT: 5000,
        POSITION: 'top-right'
    },

    STORAGE_KEYS: {
        TOKEN: 'auth_token',
        USER: 'user_data',
        PREFERENCES: 'user_preferences',
        CACHE: 'app_cache'
    },

    FEATURES: {
        ENABLE_NOTIFICATIONS: true,
        ENABLE_CHAT: true,
        ENABLE_VIDEO_CALL: false,
        ENABLE_TELEMEDICINE: false,
        ENABLE_EXPORT: true
    },

    SCREENS: {
        DASHBOARD: { title: 'Dashboard', icon: '📊' },
        PROFILE: { title: 'Patient Profile', icon: '👤' },
        APPOINTMENTS: { title: 'Appointments', icon: '📅' },
        MEDICAL: { title: 'Medical Records', icon: '📋' },
        PRESCRIPTIONS: { title: 'Prescriptions', icon: '💊' },
        LABTEST: { title: 'Lab Tests', icon: '🔬' },
        BILLING: { title: 'Billing', icon: '💰' },
        INSURANCE: { title: 'Insurance', icon: '🛡️' },
        DOCUMENTS: { title: 'Documents', icon: '📂' },
        FEEDBACK: { title: 'Feedback', icon: '⭐' }
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}