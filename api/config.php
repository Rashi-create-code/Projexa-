<?php
// ============================================
// PATIENT MODULE - PHP CONFIGURATION
// ============================================

// Database Configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASSWORD', '');
define('DB_NAME', 'patient_module_db');
define('DB_PORT', 3306);

// Application Configuration
define('APP_NAME', 'Patient Module');
define('APP_VERSION', '1.0.0');
define('APP_URL', 'http://127.0.0.1/Patient-Module');
define('APP_ENV', 'development'); // development or production

// JWT Configuration
define('JWT_SECRET', 'your_super_secret_key_change_this_in_production_12345');
define('JWT_ALGORITHM', 'HS256');
define('JWT_EXPIRATION', 86400); // 24 hours in seconds

// File Upload Configuration
define('UPLOAD_DIR', '../uploads/');
define('MAX_FILE_SIZE', 5242880); // 5MB
define('ALLOWED_FILE_TYPES', ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx']);

// CORS Configuration
define('ALLOWED_ORIGINS', [
    'http://localhost',
    'http://127.0.0.1',
    'http://localhost/Patient-Module',
    'http://127.0.0.1/Patient-Module'
]);

// Email Configuration
define('MAIL_HOST', 'smtp.gmail.com');
define('MAIL_PORT', 587);
define('MAIL_USERNAME', 'your-email@gmail.com');
define('MAIL_PASSWORD', 'your-app-password');
define('MAIL_FROM', 'noreply@patient-module.com');
define('MAIL_FROM_NAME', 'Patient Module');

// Security Configuration
define('ENABLE_HTTPS', false); // Set to true in production
define('SESSION_TIMEOUT', 1800); // 30 minutes
define('PASSWORD_MIN_LENGTH', 8);
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOCK_TIME_MINUTES', 15);

// Pagination
define('DEFAULT_PAGE', 1);
define('DEFAULT_LIMIT', 10);
define('MAX_LIMIT', 100);

// Error Handling
error_reporting(E_ALL);
ini_set('display_errors', APP_ENV === 'development' ? 1 : 0);
ini_set('log_errors', 1);
ini_set('error_log', '../logs/error.log');

// Set default timezone
date_default_timezone_set('Asia/Kolkata');

// Header Configuration
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: ' . (in_array($_SERVER['HTTP_ORIGIN'] ?? '', ALLOWED_ORIGINS) ? $_SERVER['HTTP_ORIGIN'] : ALLOWED_ORIGINS[0]));
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ============================================
// Database Connection Class
// ============================================

class Database {
    private $connection;
    private static $instance = null;

    private function __construct() {
        try {
            $this->connection = new mysqli(
                DB_HOST,
                DB_USER,
                DB_PASSWORD,
                DB_NAME,
                DB_PORT
            );

            if ($this->connection->connect_error) {
                throw new Exception('Database Connection Failed: ' . $this->connection->connect_error);
            }

            $this->connection->set_charset('utf8mb4');
        } catch (Exception $e) {
            error_log('Database Connection Error: ' . $e->getMessage());
            die(json_encode(['success' => false, 'message' => 'Database connection failed']));
        }
    }

    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function getConnection() {
        return $this->connection;
    }

    public function query($sql) {
        return $this->connection->query($sql);
    }

    public function prepare($sql) {
        return $this->connection->prepare($sql);
    }

    public function escape($string) {
        return $this->connection->real_escape_string($string);
    }

    public function lastId() {
        return $this->connection->insert_id;
    }

    public function affectedRows() {
        return $this->connection->affected_rows;
    }

    public function closeConnection() {
        if ($this->connection) {
            $this->connection->close();
        }
    }
}

// ============================================
// Helper Functions
// ============================================

/**
 * Send JSON response
 */
function sendResponse($success = true, $message = '', $data = null, $code = 200) {
    http_response_code($code);
    echo json_encode([
        'success' => $success,
        'message' => $message,
        'data' => $data,
        'timestamp' => date('Y-m-d H:i:s')
    ]);
    exit();
}

/**
 * Get request method
 */
function getMethod() {
    return $_SERVER['REQUEST_METHOD'];
}

/**
 * Get request data (JSON or form)
 */
function getRequestData() {
    $method = getMethod();
    
    if ($method === 'GET') {
        return $_GET;
    } elseif ($method === 'POST' || $method === 'PUT' || $method === 'DELETE') {
        $input = file_get_contents('php://input');
        $data = json_decode($input, true);
        return $data ?? $_POST;
    }
    
    return [];
}

/**
 * Validate required fields
 */
function validateRequired($data, $fields) {
    $missing = [];
    
    foreach ($fields as $field) {
        if (!isset($data[$field]) || trim($data[$field]) === '') {
            $missing[] = $field;
        }
    }
    
    if (!empty($missing)) {
        sendResponse(false, 'Missing required fields: ' . implode(', ', $missing), null, 400);
    }
    
    return true;
}

/**
 * Validate email
 */
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

/**
 * Validate phone
 */
function validatePhone($phone) {
    return preg_match('/^[\d\s\-\+\(\)]{10,}$/', $phone);
}

/**
 * Hash password
 */
function hashPassword($password) {
    return password_hash($password, PASSWORD_BCRYPT, ['cost' => 10]);
}

/**
 * Verify password
 */
function verifyPassword($password, $hash) {
    return password_verify($password, $hash);
}

/**
 * Generate JWT Token
 */
function generateJWT($data) {
    $header = base64UrlEncode(json_encode(['alg' => JWT_ALGORITHM, 'typ' => 'JWT']));
    $payload = base64UrlEncode(json_encode(array_merge($data, ['iat' => time(), 'exp' => time() + JWT_EXPIRATION])));
    $signature = base64UrlEncode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    return "$header.$payload.$signature";
}

/**
 * Verify JWT Token
 */
function verifyJWT($token) {
    $parts = explode('.', $token);
    
    if (count($parts) !== 3) {
        return null;
    }
    
    $header = $parts[0];
    $payload = $parts[1];
    $signature = $parts[2];
    
    $expectedSignature = base64UrlEncode(hash_hmac('sha256', "$header.$payload", JWT_SECRET, true));
    
    if (!hash_equals($signature, $expectedSignature)) {
        return null;
    }
    
    $decoded = json_decode(base64UrlDecode($payload), true);
    
    if ($decoded['exp'] < time()) {
        return null;
    }
    
    return $decoded;
}

/**
 * Base64 URL Encode
 */
function base64UrlEncode($data) {
    return str_replace(['+', '/', '='], ['-', '_', ''], base64_encode($data));
}

/**
 * Base64 URL Decode
 */
function base64UrlDecode($data) {
    return base64_decode(str_replace(['-', '_'], ['+', '/'], $data));
}

/**
 * Get authorization header
 */
function getAuthorizationHeader() {
    if (isset($_SERVER['Authorization'])) {
        return $_SERVER['Authorization'];
    }
    
    if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
        return $_SERVER['HTTP_AUTHORIZATION'];
    }
    
    if (function_exists('apache_request_headers')) {
        $headers = apache_request_headers();
        if (isset($headers['Authorization'])) {
            return $headers['Authorization'];
        }
    }
    
    return null;
}

/**
 * Get Bearer token from header
 */
function getBearerToken() {
    $header = getAuthorizationHeader();
    
    if ($header && strpos($header, 'Bearer ') === 0) {
        return substr($header, 7);
    }
    
    return null;
}

/**
 * Generate unique ID
 */
function generateUniqueId($prefix = '') {
    $timestamp = microtime(true);
    $random = mt_rand(1000, 9999);
    $id = $prefix . '-' . date('Ymd') . '-' . $random;
    return $id;
}

/**
 * Sanitize input
 */
function sanitizeInput($input) {
    if (is_array($input)) {
        return array_map('sanitizeInput', $input);
    }
    
    return htmlspecialchars(trim($input), ENT_QUOTES, 'UTF-8');
}

/**
 * Log activity
 */
function logActivity($userId, $action, $tableName, $recordId, $oldValue = null, $newValue = null) {
    $db = Database::getInstance();
    $conn = $db->getConnection();
    
    $ipAddress = $_SERVER['REMOTE_ADDR'];
    
    $sql = "INSERT INTO audit_logs (user_id, action, table_name, record_id, old_value, new_value, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $conn->prepare($sql);
    $stmt->bind_param('issipss', $userId, $action, $tableName, $recordId, $oldValue, $newValue, $ipAddress);
    return $stmt->execute();
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    $token = getBearerToken();
    
    if (!$token) {
        sendResponse(false, 'No authentication token provided', null, 401);
    }
    
    $decoded = verifyJWT($token);
    
    if (!$decoded) {
        sendResponse(false, 'Invalid or expired token', null, 401);
    }
    
    return $decoded;
}

// ============================================
// Autoloader for Classes
// ============================================

spl_autoload_register(function($class) {
    $file = __DIR__ . '/classes/' . $class . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});

?>