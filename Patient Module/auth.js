// ============================================
// AUTHENTICATION UTILITY
// ============================================

const AUTH = {
    isAuthenticated: function() {
        return !!localStorage.getItem('auth_token');
    },

    getCurrentUser: function() {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    },

    getToken: function() {
        return localStorage.getItem('auth_token');
    },

    isTokenExpired: function() {
        const userData = this.getCurrentUser();
        if (!userData || !userData.loginTime) return true;

        const loginTime = new Date(userData.loginTime);
        const currentTime = new Date();
        const diffMinutes = (currentTime - loginTime) / (1000 * 60);

        return diffMinutes > 1440;
    },

    verify: function() {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
            return false;
        }

        if (this.isTokenExpired()) {
            this.logout();
            alert('Session expired. Please login again.');
            return false;
        }

        return true;
    },

    login: function(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'john.doe@email.com' && password === 'password123') {
                    const userData = {
                        id: 'PAT-123456',
                        name: 'John Doe',
                        email: email,
                        loginTime: new Date().toISOString()
                    };

                    const token = 'dummy-token';

                    localStorage.setItem('auth_token', token);
                    localStorage.setItem('user_data', JSON.stringify(userData));

                    resolve({ success: true, user: userData });
                } else {
                    reject({ success: false, message: 'Invalid credentials' });
                }
            }, 500);
        });
    },

    // ✅ FIXED LOGOUT
    logout: function() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        localStorage.removeItem('user_preferences');

        window.location.href = 'login.html'; // 🔥 important fix
    }
};