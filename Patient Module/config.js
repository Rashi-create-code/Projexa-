// ============================================
// PATIENT MODULE - CONFIGURATION
// ============================================
 
const CONFIG = {
    // App Settings
    APP_NAME: 'Patient Module',
    APP_VERSION: '1.0.0',
    HOSPITAL_NAME: 'City Hospital Management System',
    
    // API Configuration
    API: {
        BASE_URL: 'http://localhost:3000/api',
        TIMEOUT: 5000,
        RETRY_ATTEMPTS: 3,
        HEADERS: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token') || ''
        }
    },
 
    // User Settings
    USER: {
        ID: 'PAT-123456',
        NAME: 'John Doe',
        EMAIL: 'john.doe@email.com',
        PHONE: '+91 98765-43210',
        AVATAR: 'https://i.pravatar.cc/150?img=1'
    },
 
    // Date Formats
    DATE_FORMAT: 'DD/MM/YYYY',
    TIME_FORMAT: 'HH:MM',
    
    // Pagination
    PAGINATION: {
        DEFAULT_PAGE: 1,
        DEFAULT_LIMIT: 10,
        OPTIONS: [10, 20, 50, 100]
    },
 
    // Status Colors
    STATUS_COLORS: {
        active: '#2e8b57',
        pending: '#f39c12',
        completed: '#0c5460',
        cancelled: '#c82333',
        inactive: '#999'
    },
 
    // Notification Settings
    NOTIFICATIONS: {
        ENABLED: true,
        TIMEOUT: 5000,
        POSITION: 'top-right'
    },
 
    // Local Storage Keys
    STORAGE_KEYS: {
        TOKEN: 'auth_token',
        USER: 'user_data',
        PREFERENCES: 'user_preferences',
        CACHE: 'app_cache'
    },
 
    // Features
    FEATURES: {
        ENABLE_NOTIFICATIONS: true,
        ENABLE_CHAT: true,
        ENABLE_VIDEO_CALL: false,
        ENABLE_TELEMEDICINE: false,
        ENABLE_EXPORT: true
    },
 
    // Screen Titles
    SCREENS: {
        DASHBOARD: {
            title: 'Dashboard',
            icon: '📊'
        },
        PROFILE: {
            title: 'Patient Profile',
            icon: '👤'
        },
        APPOINTMENTS: {
            title: 'Appointments',
            icon: '📅'
        },
        MEDICAL: {
            title: 'Medical Records',
            icon: '📋'
        },
        PRESCRIPTIONS: {
            title: 'Prescriptions',
            icon: '💊'
        },
        LABTEST: {
            title: 'Lab Tests',
            icon: '🔬'
        },
        BILLING: {
            title: 'Billing',
            icon: '💰'
        },
        INSURANCE: {
            title: 'Insurance',
            icon: '🛡️'
        },
        DOCUMENTS: {
            title: 'Documents',
            icon: '📂'
        },
        FEEDBACK: {
            title: 'Feedback',
            icon: '⭐'
        }
    }
};
 
// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}