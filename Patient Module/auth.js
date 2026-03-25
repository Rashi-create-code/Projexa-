// ============================================
// AUTHENTICATION UTILITY
// ============================================

const AUTH = {
    // Check if user is authenticated
    isAuthenticated: function() {
        return !!localStorage.getItem('auth_token');
    },

    // Get current user data
    getCurrentUser: function() {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    },

    // Get authentication token
    getToken: function() {
        return localStorage.getItem('auth_token');
    },

    // Check token expiration
    isTokenExpired: function() {
        const userData = this.getCurrentUser();
        if (!userData || !userData.loginTime) return true;

        const loginTime = new Date(userData.loginTime);
        const currentTime = new Date();
        const diffMinutes = (currentTime - loginTime) / (1000 * 60);
        
        // Token expires after 24 hours
        return diffMinutes > 1440;
    },

    // Verify authentication
    verify: function() {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
            return false;
        }

        if (this.isTokenExpired()) {
            this.logout();
            alert('Your session has expired. Please login again.');
            return false;
        }

        return true;
    },

    // Login user
    login: function(email, password) {
        return new Promise((resolve, reject) => {
            // Simulate API call
            setTimeout(() => {
                // Validate credentials
                if (email === 'john.doe@email.com' && password === 'password123') {
                    const userData = {
                        id: 'PAT-123456',
                        name: 'John Doe',
                        email: email,
                        avatar: 'https://i.pravatar.cc/150?img=1',
                        phone: '+91 98765-43210',
                        department: 'Cardiology',
                        doctor: 'Dr. Sarah Lee',
                        loginTime: new Date().toISOString()
                    };

                    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + 
                                 btoa(JSON.stringify(userData)) + 
                                 '.signature';

                    localStorage.setItem('auth_token', token);
                    localStorage.setItem('user_data', JSON.stringify(userData));

                    resolve({
                        success: true,
                        message: 'Login successful!',
                        user: userData
                    });
                } else {
                    reject({
                        success: false,
                        message: 'Invalid email or password'
                    });
                }
            }, 1000);
        });
    },

    // Logout user
    logout: function() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        localStorage.removeItem('user_preferences');
    },

    // Get user info
    getUser: function(field) {
        const user = this.getCurrentUser();
        if (!user) return null;
        return field ? user[field] : user;
    },

    // Update user info
    updateUser: function(userData) {
        const currentUser = this.getCurrentUser();
        const updatedUser = { ...currentUser, ...userData };
        localStorage.setItem('user_data', JSON.stringify(updatedUser));
        return updatedUser;
    },

    // Check user permission
    hasPermission: function(permission) {
        const user = this.getCurrentUser();
        if (!user) return false;
        
        const permissions = user.permissions || [];
        return permissions.includes(permission);
    },

    // Get user role
    getRole: function() {
        const user = this.getCurrentUser();
        return user ? user.role || 'patient' : null;
    },

    // Refresh token
    refreshToken: function() {
        return new Promise((resolve, reject) => {
            // Simulate token refresh
            setTimeout(() => {
                const user = this.getCurrentUser();
                if (!user) {
                    reject({ message: 'No user logged in' });
                    return;
                }

                // Create new token
                const newToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + 
                                btoa(JSON.stringify(user)) + 
                                '.new-signature';

                localStorage.setItem('auth_token', newToken);
                resolve({ success: true, token: newToken });
            }, 500);
        });
    },

    // Get user session duration
    getSessionDuration: function() {
        const user = this.getCurrentUser();
        if (!user || !user.loginTime) return 0;

        const loginTime = new Date(user.loginTime);
        const currentTime = new Date();
        const diffSeconds = (currentTime - loginTime) / 1000;
        
        return {
            seconds: Math.floor(diffSeconds % 60),
            minutes: Math.floor((diffSeconds / 60) % 60),
            hours: Math.floor(diffSeconds / 3600)
        };
    },

    // Format session duration for display
    formatSessionDuration: function() {
        const duration = this.getSessionDuration();
        if (duration.hours > 0) {
            return `${duration.hours}h ${duration.minutes}m`;
        } else if (duration.minutes > 0) {
            return `${duration.minutes}m ${duration.seconds}s`;
        } else {
            return `${duration.seconds}s`;
        }
    }
};

// ============================================
// API CALL WITH AUTHENTICATION
// ============================================

function authenticatedApiCall(endpoint, method = 'GET', data = null) {
    if (!AUTH.isAuthenticated()) {
        window.location.href = 'login.html';
        return Promise.reject('Not authenticated');
    }

    const token = AUTH.getToken();
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    };

    if (data && method !== 'GET') {
        options.body = JSON.stringify(data);
    }

    return fetch(CONFIG.API.BASE_URL + endpoint, options)
        .then(response => {
            if (response.status === 401) {
                // Token expired, redirect to login
                AUTH.logout();
                window.location.href = 'login.html';
            }
            return response.json();
        })
        .catch(error => {
            console.error('API Error:', error);
            throw error;
        });
}

// ============================================
// SESSION MANAGEMENT
// ============================================

// Auto-logout on inactivity (optional)
let inactivityTimer;
const INACTIVITY_TIMEOUT = 30 * 60 * 1000; // 30 minutes

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    
    inactivityTimer = setTimeout(() => {
        if (AUTH.isAuthenticated()) {
            AUTH.logout();
            alert('Your session has expired due to inactivity. Please login again.');
            window.location.href = 'login.html';
        }
    }, INACTIVITY_TIMEOUT);
}

// Reset timer on user activity
if (document.addEventListener) {
    document.addEventListener('click', resetInactivityTimer);
    document.addEventListener('keypress', resetInactivityTimer);
    document.addEventListener('scroll', resetInactivityTimer);
    document.addEventListener('mousemove', resetInactivityTimer);
}

// Initialize inactivity timer
if (AUTH.isAuthenticated()) {
    resetInactivityTimer();
}