<?php
// ============================================
// AUTHENTICATION API
// ============================================
// File: api/auth.php

require_once 'config.php';

class AuthAPI {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance();
    }

    /**
     * ENDPOINT: POST /api/auth/login
     * Login user with email and password
     */
    public function login() {
        $data = getRequestData();
        
        // Validate required fields
        validateRequired($data, ['email', 'password']);
        
        $email = sanitizeInput($data['email']);
        $password = $data['password'];
        
        // Validate email format
        if (!validateEmail($email)) {
            sendResponse(false, 'Invalid email format', null, 400);
        }
        
        // Check if user exists
        $conn = $this->db->getConnection();
        $sql = "SELECT id, patient_id, first_name, last_name, email, password, phone, avatar_url, status 
                FROM users WHERE email = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows === 0) {
            // Log failed login attempt
            logActivity(0, 'LOGIN_FAILED', 'users', 0, 'Email not found', $email);
            sendResponse(false, 'Invalid email or password', null, 401);
        }
        
        $user = $result->fetch_assoc();
        
        // Check if user is active
        if ($user['status'] !== 'Active') {
            sendResponse(false, 'Account is inactive or suspended', null, 403);
        }
        
        // Verify password
        if (!verifyPassword($password, $user['password'])) {
            // Log failed login attempt
            logActivity($user['id'], 'LOGIN_FAILED', 'users', $user['id'], 'Wrong password', $email);
            sendResponse(false, 'Invalid email or password', null, 401);
        }
        
        // Generate JWT token
        $tokenData = [
            'id' => $user['id'],
            'patient_id' => $user['patient_id'],
            'name' => $user['first_name'] . ' ' . $user['last_name'],
            'email' => $user['email'],
            'type' => 'patient'
        ];
        
        $token = generateJWT($tokenData);
        
        // Log successful login
        logActivity($user['id'], 'LOGIN_SUCCESS', 'users', $user['id'], null, 'Successful login');
        
        // Record login in history
        $sql = "INSERT INTO login_history (user_id, user_type, ip_address, status) 
                VALUES (?, 'Patient', ?, 'Success')";
        $stmt = $conn->prepare($sql);
        $ipAddress = $_SERVER['REMOTE_ADDR'];
        $stmt->bind_param('is', $user['id'], $ipAddress);
        $stmt->execute();
        
        // Prepare response
        $response = [
            'id' => $user['id'],
            'patient_id' => $user['patient_id'],
            'name' => $user['first_name'] . ' ' . $user['last_name'],
            'email' => $user['email'],
            'phone' => $user['phone'],
            'avatar' => $user['avatar_url'],
            'token' => $token,
            'expires_in' => JWT_EXPIRATION
        ];
        
        sendResponse(true, 'Login successful', $response, 200);
    }

    /**
     * ENDPOINT: POST /api/auth/register
     * Register new patient
     */
    public function register() {
        $data = getRequestData();
        
        // Validate required fields
        validateRequired($data, ['first_name', 'last_name', 'email', 'password', 'phone']);
        
        $firstName = sanitizeInput($data['first_name']);
        $lastName = sanitizeInput($data['last_name']);
        $email = sanitizeInput($data['email']);
        $password = $data['password'];
        $phone = sanitizeInput($data['phone']);
        
        // Validate email format
        if (!validateEmail($email)) {
            sendResponse(false, 'Invalid email format', null, 400);
        }
        
        // Validate phone format
        if (!validatePhone($phone)) {
            sendResponse(false, 'Invalid phone number', null, 400);
        }
        
        // Validate password length
        if (strlen($password) < PASSWORD_MIN_LENGTH) {
            sendResponse(false, 'Password must be at least ' . PASSWORD_MIN_LENGTH . ' characters', null, 400);
        }
        
        // Check if email already exists
        $conn = $this->db->getConnection();
        $sql = "SELECT id FROM users WHERE email = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('s', $email);
        $stmt->execute();
        
        if ($stmt->get_result()->num_rows > 0) {
            sendResponse(false, 'Email already registered', null, 409);
        }
        
        // Generate patient ID
        $patientId = generateUniqueId('PAT');
        
        // Hash password
        $hashedPassword = hashPassword($password);
        
        // Insert new user
        $sql = "INSERT INTO users (patient_id, first_name, last_name, email, password, phone, status) 
                VALUES (?, ?, ?, ?, ?, ?, 'Active')";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('ssssss', $patientId, $firstName, $lastName, $email, $hashedPassword, $phone);
        
        if (!$stmt->execute()) {
            sendResponse(false, 'Registration failed. Please try again.', null, 500);
        }
        
        $userId = $conn->insert_id;
        
        // Log activity
        logActivity($userId, 'USER_REGISTERED', 'users', $userId, null, $email);
        
        // Generate JWT token
        $tokenData = [
            'id' => $userId,
            'patient_id' => $patientId,
            'name' => $firstName . ' ' . $lastName,
            'email' => $email,
            'type' => 'patient'
        ];
        
        $token = generateJWT($tokenData);
        
        $response = [
            'id' => $userId,
            'patient_id' => $patientId,
            'name' => $firstName . ' ' . $lastName,
            'email' => $email,
            'phone' => $phone,
            'token' => $token,
            'expires_in' => JWT_EXPIRATION
        ];
        
        sendResponse(true, 'Registration successful', $response, 201);
    }

    /**
     * ENDPOINT: POST /api/auth/logout
     * Logout user
     */
    public function logout() {
        $user = isAuthenticated();
        
        // Record logout in history
        $conn = $this->db->getConnection();
        $sql = "UPDATE login_history SET logout_time = NOW() 
                WHERE user_id = ? ORDER BY id DESC LIMIT 1";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        
        // Log activity
        logActivity($user['id'], 'LOGOUT', 'users', $user['id'], null, 'User logged out');
        
        sendResponse(true, 'Logout successful', null, 200);
    }

    /**
     * ENDPOINT: POST /api/auth/refresh
     * Refresh authentication token
     */
    public function refreshToken() {
        $user = isAuthenticated();
        
        // Generate new token
        $tokenData = [
            'id' => $user['id'],
            'patient_id' => $user['patient_id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'type' => 'patient'
        ];
        
        $token = generateJWT($tokenData);
        
        $response = [
            'token' => $token,
            'expires_in' => JWT_EXPIRATION
        ];
        
        sendResponse(true, 'Token refreshed', $response, 200);
    }

    /**
     * ENDPOINT: POST /api/auth/verify
     * Verify token and get user info
     */
    public function verify() {
        $user = isAuthenticated();
        
        // Get full user info from database
        $conn = $this->db->getConnection();
        $sql = "SELECT id, patient_id, first_name, last_name, email, phone, avatar_url FROM users WHERE id = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows === 0) {
            sendResponse(false, 'User not found', null, 404);
        }
        
        $userData = $result->fetch_assoc();
        
        $response = [
            'valid' => true,
            'user' => [
                'id' => $userData['id'],
                'patient_id' => $userData['patient_id'],
                'name' => $userData['first_name'] . ' ' . $userData['last_name'],
                'email' => $userData['email'],
                'phone' => $userData['phone'],
                'avatar' => $userData['avatar_url']
            ]
        ];
        
        sendResponse(true, 'Token is valid', $response, 200);
    }

    /**
     * ENDPOINT: POST /api/auth/change-password
     * Change user password
     */
    public function changePassword() {
        $user = isAuthenticated();
        $data = getRequestData();
        
        validateRequired($data, ['current_password', 'new_password', 'confirm_password']);
        
        $currentPassword = $data['current_password'];
        $newPassword = $data['new_password'];
        $confirmPassword = $data['confirm_password'];
        
        // Validate new password
        if (strlen($newPassword) < PASSWORD_MIN_LENGTH) {
            sendResponse(false, 'Password must be at least ' . PASSWORD_MIN_LENGTH . ' characters', null, 400);
        }
        
        // Check passwords match
        if ($newPassword !== $confirmPassword) {
            sendResponse(false, 'Passwords do not match', null, 400);
        }
        
        // Get current password hash
        $conn = $this->db->getConnection();
        $sql = "SELECT password FROM users WHERE id = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows === 0) {
            sendResponse(false, 'User not found', null, 404);
        }
        
        $userData = $result->fetch_assoc();
        
        // Verify current password
        if (!verifyPassword($currentPassword, $userData['password'])) {
            sendResponse(false, 'Current password is incorrect', null, 401);
        }
        
        // Update password
        $hashedPassword = hashPassword($newPassword);
        $sql = "UPDATE users SET password = ? WHERE id = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('si', $hashedPassword, $user['id']);
        
        if (!$stmt->execute()) {
            sendResponse(false, 'Failed to change password', null, 500);
        }
        
        // Log activity
        logActivity($user['id'], 'PASSWORD_CHANGED', 'users', $user['id'], null, 'Password changed');
        
        sendResponse(true, 'Password changed successfully', null, 200);
    }

    /**
     * ENDPOINT: POST /api/auth/forgot-password
     * Request password reset
     */
    public function forgotPassword() {
        $data = getRequestData();
        
        validateRequired($data, ['email']);
        
        $email = sanitizeInput($data['email']);
        
        // Check if email exists
        $conn = $this->db->getConnection();
        $sql = "SELECT id, first_name, last_name FROM users WHERE email = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows === 0) {
            // Don't reveal if email exists or not (security best practice)
            sendResponse(true, 'If email exists, password reset link has been sent', null, 200);
        }
        
        // In production, generate reset token and send email
        // For now, just return success
        
        sendResponse(true, 'If email exists, password reset link has been sent', null, 200);
    }
}

// ============================================
// ROUTE HANDLER
// ============================================

$method = getMethod();

if ($method === 'POST') {
    $auth = new AuthAPI();
    
    $action = $_GET['action'] ?? null;
    
    switch ($action) {
        case 'login':
            $auth->login();
            break;
        case 'register':
            $auth->register();
            break;
        case 'logout':
            $auth->logout();
            break;
        case 'refresh':
            $auth->refreshToken();
            break;
        case 'verify':
            $auth->verify();
            break;
        case 'change-password':
            $auth->changePassword();
            break;
        case 'forgot-password':
            $auth->forgotPassword();
            break;
        default:
            sendResponse(false, 'Invalid action', null, 400);
    }
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}

?>