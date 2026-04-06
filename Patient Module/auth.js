// ============================================
// AUTHENTICATION UTILITY - REAL API
// ============================================

const AUTH = {
    isAuthenticated: function () {
        return !!localStorage.getItem('auth_token');
    },

    getCurrentUser: function () {
        const userData = localStorage.getItem('user_data');
        return userData ? JSON.parse(userData) : null;
    },

    getToken: function () {
        return localStorage.getItem('auth_token');
    },

    getHeaders: function () {
        return {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + this.getToken()
        };
    },

    verify: function () {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },

    login: function (email, password) {
        return fetch('http://127.0.0.1/Patient-Module/api/auth.php?action=login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                localStorage.setItem('auth_token', data.data.token);
                localStorage.setItem('user_data', JSON.stringify({
                    id: data.data.patient_id,
                    dbId: data.data.id,
                    name: data.data.name,
                    email: data.data.email,
                    phone: data.data.phone,
                    avatar: data.data.avatar,
                    loginTime: new Date().toISOString()
                }));
                return data;
            } else {
                throw data;
            }
        });
    },

    register: function (formData) {
        return fetch('http://127.0.0.1/Patient-Module/api/auth.php?action=register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                localStorage.setItem('auth_token', data.data.token);
                localStorage.setItem('user_data', JSON.stringify({
                    id: data.data.patient_id,
                    dbId: data.data.id,
                    name: data.data.name,
                    email: data.data.email,
                    phone: data.data.phone,
                    loginTime: new Date().toISOString()
                }));
                return data;
            } else {
                throw data;
            }
        });
    },

    logout: function () {
        fetch('http://127.0.0.1/Patient-Module/api/auth.php?action=logout', {
            method: 'POST',
            headers: this.getHeaders()
        }).finally(() => {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user_data');
            localStorage.removeItem('user_preferences');
            window.location.href = 'login.html';
        });
    }
};