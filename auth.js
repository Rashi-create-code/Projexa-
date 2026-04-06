// ============================================
// PATIENT MODULE - AUTH HELPER (client-side)
// ============================================
// File: auth.js
// Handles token storage, retrieval, and logout.
// Referenced by index.html and main.js as AUTH.*

const AUTH = (function () {

    const TOKEN_KEY = 'auth_token';
    const USER_KEY  = 'user_data';

    /**
     * Return the stored JWT token, or null if not found.
     */
    function getToken() {
        return localStorage.getItem(TOKEN_KEY) || null;
    }

    /**
     * Return the stored user object, or null.
     */
    function getUser() {
        try {
            const raw = localStorage.getItem(USER_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    /**
     * Return true if a token exists (basic client-side check).
     */
    function isLoggedIn() {
        return !!getToken();
    }

    /**
     * Clear all auth data and redirect to login page.
     */
    function logout() {
        const token = getToken();

        // Notify the server (fire-and-forget — don't block the redirect)
        if (token) {
            fetch('http://127.0.0.1/Patient-Module/api/auth.php?action=logout', {
                method:  'POST',
                headers: {
                    'Content-Type':  'application/json',
                    'Authorization': 'Bearer ' + token
                }
            }).catch(() => {}); // ignore errors
        }

        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        window.location.href = 'login.html';
    }

    /**
     * Verify the token with the server and return the user info,
     * or redirect to login if the token is invalid/expired.
     */
    async function verifyToken() {
        const token = getToken();
        if (!token) {
            window.location.href = 'login.html';
            return null;
        }

        try {
            const res  = await fetch('http://127.0.0.1/Patient-Module/api/auth.php?action=verify', {
                method:  'POST',
                headers: {
                    'Content-Type':  'application/json',
                    'Authorization': 'Bearer ' + token
                }
            });
            const data = await res.json();

            if (!data.success) {
                logout();
                return null;
            }

            return data.data.user;
        } catch (e) {
            // Network error — keep the user in but log it
            console.warn('Token verification failed (network error):', e);
            return getUser();
        }
    }

    // Public API
    return { getToken, getUser, isLoggedIn, logout, verifyToken };
})();