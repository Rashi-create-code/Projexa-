// ============================================
// PATIENT MODULE - MAIN JAVASCRIPT
// ============================================

// Show Screen Function
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.add('hidden'));

    // Show selected screen
    const selectedScreen = document.getElementById(screenId);
    if (selectedScreen) {
        selectedScreen.classList.remove('hidden');
    }

    // Update active menu item
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));
    
    // Find and activate the clicked menu item
    const clickedItem = document.querySelector(`.menu-item.${screenId}`);
    if (clickedItem) {
        clickedItem.classList.add('active');
    }

    // Load content for the screen
    loadScreenContent(screenId);

    // Scroll to top
    window.scrollTo(0, 0);
}

// Load Screen Content
function loadScreenContent(screenId) {
    const contentId = screenId + 'Content';
    const contentElement = document.getElementById(contentId);

    if (!contentElement) return;

    // Load appropriate content based on screen
    switch(screenId) {
        case 'dashboard':
            loadDashboard(contentElement);
            break;
        case 'profile':
            loadProfile(contentElement);
            break;
        case 'appointments':
            loadAppointments(contentElement);
            break;
        case 'medical':
            loadMedicalRecords(contentElement);
            break;
        case 'prescriptions':
            loadPrescriptions(contentElement);
            break;
        case 'labtest':
            loadLabTests(contentElement);
            break;
        case 'billing':
            loadBilling(contentElement);
            break;
        case 'insurance':
            loadInsurance(contentElement);
            break;
        case 'documents':
            loadDocuments(contentElement);
            break;
        case 'feedback':
            loadFeedback(contentElement);
            break;
        default:
            contentElement.innerHTML = '<p>Screen not found</p>';
    }
}

// Update Active Navigation
function updateActiveNav(element) {
    const navLinks = document.querySelectorAll('.nav-links span:not(.profile-dropdown)');
    navLinks.forEach(link => link.classList.remove('active'));
    element.classList.add('active');
}

// Toggle Profile Dropdown
function toggleProfileDropdown() {
    const dropdown = document.getElementById('profileDropdown');
    dropdown.classList.toggle('hidden');
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const profileDropdown = document.getElementById('profileDropdown');
    const profileSpan = document.querySelector('.profile-dropdown');
    
    if (!profileSpan.contains(event.target) && !profileDropdown.contains(event.target)) {
        profileDropdown.classList.add('hidden');
    }
});

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Close modal on background click
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
});

// Tab Switching Function
function switchTab(event, tabName) {
    // Hide all tab contents in current tab group
    const tabContainer = event.target.closest('.tabs').nextElementSibling;
    let currentTab = tabContainer;
    
    while (currentTab && !currentTab.classList.contains('tab-content')) {
        currentTab = currentTab.nextElementSibling;
        if (currentTab && currentTab.classList.contains('tab-content')) {
            currentTab.classList.remove('active');
        }
    }

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Update active tab button
    const tabButtons = document.querySelectorAll('.tab-button');
    tabButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Alert Functions
function showAlert(message, type = 'info') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.innerHTML = `<span>${message}</span>`;
    
    const mainContent = document.querySelector('.main-content');
    mainContent.insertBefore(alert, mainContent.firstChild);

    // Auto remove after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

function showSuccessAlert(message) {
    showAlert('✅ ' + message, 'success');
}

function showErrorAlert(message) {
    showAlert('❌ ' + message, 'danger');
}

function showInfoAlert(message) {
    showAlert('ℹ️ ' + message, 'info');
}

function showWarningAlert(message) {
    showAlert('⚠️ ' + message, 'warning');
}

// Format Date Function
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Format Currency Function
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

// Get Status Badge HTML
function getStatusBadge(status) {
    const statusMap = {
        'Confirmed': 'status-active',
        'Pending': 'status-pending',
        'Completed': 'status-completed',
        'Cancelled': 'status-cancelled',
        'Active': 'status-active',
        'Inactive': 'status-pending'
    };

    const className = statusMap[status] || 'status-pending';
    return `<span class="status-badge ${className}">${status}</span>`;
}

// Export Data Functions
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

function downloadCSV(data, filename) {
    let csv = '';
    if (Array.isArray(data) && data.length > 0) {
        // Get headers
        const headers = Object.keys(data[0]);
        csv += headers.join(',') + '\n';
        
        // Get data
        data.forEach(row => {
            csv += headers.map(header => {
                const value = row[header];
                return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
            }).join(',') + '\n';
        });
    }

    const dataBlob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
}

// Print Function
function printElement(elementId) {
    const printWindow = window.open('', '', 'height=600,width=800');
    const element = document.getElementById(elementId);
    if (element) {
        printWindow.document.write('<html><head><title>Print</title>');
        printWindow.document.write('<link rel="stylesheet" href="css/styles.css">');
        printWindow.document.write('</head><body>');
        printWindow.document.write(element.innerHTML);
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    }
}

// Validate Email
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate Phone
function validatePhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.length >= 10;
}

// Get Age from DOB
function calculateAge(dob) {
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    return age;
}

// Local Storage Functions
function setLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function getLocalStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

function removeLocalStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

// API Call Function (Placeholder)
function apiCall(endpoint, method = 'GET', data = null) {
    return new Promise((resolve, reject) => {
        const options = {
            method: method,
            headers: CONFIG.API.HEADERS
        };

        if (data && method !== 'GET') {
            options.body = JSON.stringify(data);
        }

        fetch(CONFIG.API.BASE_URL + endpoint, options)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => resolve(data))
            .catch(error => {
                console.error('API Error:', error);
                reject(error);
            });
    });
}

// Initialize Page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Patient Module Loaded');
    
    // Check if user is logged in
    checkAuthentication();
    
    // Load dashboard by default
    showScreen('dashboard');

    // Set user information
    updateUserInfo();

    // Initialize event listeners
    initializeEventListeners();
});

// Check Authentication
function checkAuthentication() {
    const token = localStorage.getItem('auth_token');
    if (!token) {
        // Not logged in, redirect to login page
        window.location.href = 'login.html';
        return;
    }
}

// Update User Information
function updateUserInfo() {
    const userData = getLocalStorage(CONFIG.STORAGE_KEYS.USER);
    if (userData) {
        document.getElementById('userNameDisplay').textContent = userData.name || 'User';
        // You can update other user info here
    }
}

// Handle Logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear all stored data
        removeLocalStorage(CONFIG.STORAGE_KEYS.TOKEN);
        removeLocalStorage(CONFIG.STORAGE_KEYS.USER);
        removeLocalStorage(CONFIG.STORAGE_KEYS.PREFERENCES);
        
        // Show logout message
        showAlert('You have been logged out successfully!', 'success');
        
        // Redirect to login after 1 second
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}

// Change Password
function changePassword() {
    const currentPassword = prompt('Enter current password:');
    if (!currentPassword) return;
    
    const newPassword = prompt('Enter new password:');
    if (!newPassword) return;
    
    const confirmPassword = prompt('Confirm new password:');
    if (confirmPassword !== newPassword) {
        showErrorAlert('Passwords do not match!');
        return;
    }
    
    // In real app, this would call backend API
    showSuccessAlert('Password changed successfully!');
}

// Open Preferences
function openPreferences() {
    showAlert('Preferences panel coming soon!', 'info');
}

// Initialize Event Listeners
function initializeEventListeners() {
    // Add any global event listeners here
    
    // Example: Close alerts
    document.addEventListener('click', function(event) {
        if (event.target.closest('.alert')) {
            event.target.closest('.alert').remove();
        }
    });
}

// Sidebar Toggle for Mobile
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.classList.toggle('active');
    }
    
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

// Log out function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        removeLocalStorage(CONFIG.STORAGE_KEYS.TOKEN);
        removeLocalStorage(CONFIG.STORAGE_KEYS.USER);
        window.location.href = 'login.html';
    }
}