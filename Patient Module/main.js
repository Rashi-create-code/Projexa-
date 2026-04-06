// ============================================
// PATIENT MODULE - MAIN JAVASCRIPT
// ============================================

// ============================================
// CENTRAL API FETCH FUNCTION
// ============================================
function apiFetch(action, method = 'GET', body = null) {
    const options = {
        method: method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + AUTH.getToken()
        }
    };
    if (body && method !== 'GET') {
        options.body = JSON.stringify(body);
    }
    return fetch(`http://127.0.0.1/Patient-Module/api/data.php?action=${action}`, options)
        .then(res => res.json())
        .catch(err => {
            console.error('API Error:', err);
            return { success: false, message: 'Network error' };
        });
}

// Show Screen Function
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.add('hidden'));

    const selectedScreen = document.getElementById(screenId);
    if (selectedScreen) selectedScreen.classList.remove('hidden');

    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));

    const clickedItem = document.querySelector(`.menu-item.${screenId}`);
    if (clickedItem) clickedItem.classList.add('active');

    loadScreenContent(screenId);
    window.scrollTo(0, 0);
}

// Load Screen Content
function loadScreenContent(screenId) {
    const contentId = screenId + 'Content';
    const contentElement = document.getElementById(contentId);
    if (!contentElement) return;

    switch (screenId) {
        case 'dashboard':     loadDashboard(contentElement); break;
        case 'profile':       loadProfile(contentElement); break;
        case 'appointments':  loadAppointments(contentElement); break;
        case 'medical':       loadMedicalRecords(contentElement); break;
        case 'prescriptions': loadPrescriptions(contentElement); break;
        case 'labtest':       loadLabTests(contentElement); break;
        case 'billing':       loadBilling(contentElement); break;
        case 'insurance':     loadInsurance(contentElement); break;
        case 'documents':     loadDocuments(contentElement); break;
        case 'feedback':      loadFeedback(contentElement); break;
        default: contentElement.innerHTML = '<p>Screen not found</p>';
    }
}

function updateActiveNav(element) {
    const navLinks = document.querySelectorAll('.nav-links span:not(.profile-dropdown)');
    navLinks.forEach(link => link.classList.remove('active'));
    element.classList.add('active');
}

function toggleProfileDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('hidden');
}

document.addEventListener('click', function (event) {
    const profileDropdown = document.getElementById('profileDropdown');
    const profileSpan = document.querySelector('.profile-dropdown');
    if (profileSpan && profileDropdown) {
        if (!profileSpan.contains(event.target) && !profileDropdown.contains(event.target)) {
            profileDropdown.classList.add('hidden');
        }
    }
});

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add('show');
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove('show');
}

document.addEventListener('click', function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Alert Functions
function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `<span>${message}</span>`;
    const mainContent = document.querySelector('.main-content');
    mainContent.insertBefore(alert, mainContent.firstChild);
    setTimeout(() => alert.remove(), 5000);
}

function showSuccessAlert(message) { showAlert('✅ ' + message, 'success'); }
function showErrorAlert(message) { showAlert('❌ ' + message, 'danger'); }
function showInfoAlert(message) { showAlert('ℹ️ ' + message, 'info'); }
function showWarningAlert(message) { showAlert('⚠️ ' + message, 'warning'); }

// Loading placeholder
function loadingHTML() {
    return `<div style="text-align:center; padding: 40px; color: #999;">
        <div style="font-size: 30px; margin-bottom: 10px;">⏳</div>
        <div>Loading data...</div>
    </div>`;
}

// No data placeholder
function noDataHTML(message = 'No data found') {
    return `<div style="text-align:center; padding: 40px; color: #999;">
        <div style="font-size: 30px; margin-bottom: 10px;">📭</div>
        <div>${message}</div>
    </div>`;
}

// Format Date Function
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Format Currency Function
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount || 0);
}

// Get Status Badge HTML
function getStatusBadge(status) {
    const statusMap = {
        'Confirmed': 'status-active',
        'Pending': 'status-pending',
        'Completed': 'status-completed',
        'Cancelled': 'status-cancelled',
        'Active': 'status-active',
        'Inactive': 'status-pending',
        'In Process': 'status-pending',
        'Approved': 'status-active',
        'Published': 'status-completed'
    };
    const className = statusMap[status] || 'status-pending';
    return `<span class="status-badge ${className}">${status}</span>`;
}

function downloadJSON(data, filename) {
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

function calculateAge(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) age--;
    return age;
}

function setLocalStorage(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { console.error('Error saving to localStorage:', error); return false; }
}

function getLocalStorage(key) {
    try { const item = localStorage.getItem(key); return item ? JSON.parse(item) : null; }
    catch (error) { console.error('Error reading from localStorage:', error); return null; }
}

function removeLocalStorage(key) {
    try { localStorage.removeItem(key); return true; }
    catch (error) { console.error('Error removing from localStorage:', error); return false; }
}

function checkAuthentication() {
    const token = localStorage.getItem('auth_token');
    if (!token) { window.location.href = 'login.html'; return; }
}

function updateUserInfo() {
    const userData = getLocalStorage(CONFIG.STORAGE_KEYS.USER);
    if (userData) {
        const el = document.getElementById('userNameDisplay');
        if (el) el.textContent = userData.name || 'User';
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) sidebar.classList.toggle('active');
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'sidebar-overlay active';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', toggleSidebar);
    } else {
        overlay.classList.toggle('active');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        AUTH.logout();
    }
}

function initializeEventListeners() {
    document.addEventListener('click', function (event) {
        if (event.target.closest('.alert')) {
            event.target.closest('.alert').remove();
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    checkAuthentication();
    showScreen('dashboard');
    updateUserInfo();
    initializeEventListeners();
});