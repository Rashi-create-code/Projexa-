<?php
// ============================================
// PATIENT API
// ============================================
// File: api/patient.php

require_once 'config.php';

class PatientAPI {
    private $db;

    public function __construct() {
        $this->db = Database::getInstance();
    }

    /**
     * ENDPOINT: GET /api/patient/profile
     * Get patient profile information
     */
    public function getProfile() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        // Get patient info
        $sql = "SELECT id, patient_id, first_name, last_name, email, phone, date_of_birth, 
                gender, blood_group, marital_status, occupation, nationality, religion, 
                avatar_url, status, created_at FROM users WHERE id = ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows === 0) {
            sendResponse(false, 'Patient not found', null, 404);
        }
        
        $patient = $result->fetch_assoc();
        
        // Get contact info
        $sql = "SELECT * FROM contact_info WHERE patient_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $contactInfo = $stmt->get_result()->fetch_assoc() ?? [];
        
        // Get emergency contact
        $sql = "SELECT * FROM emergency_contacts WHERE patient_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $emergencyContact = $stmt->get_result()->fetch_assoc() ?? [];
        
        $response = [
            'personal' => $patient,
            'contact' => $contactInfo,
            'emergency' => $emergencyContact
        ];
        
        sendResponse(true, 'Profile retrieved successfully', $response, 200);
    }

    /**
     * ENDPOINT: PUT /api/patient/profile
     * Update patient profile
     */
    public function updateProfile() {
        $user = isAuthenticated();
        $data = getRequestData();
        
        $conn = $this->db->getConnection();
        
        // Update personal info
        if (isset($data['personal'])) {
            $personal = $data['personal'];
            
            $sql = "UPDATE users SET 
                    first_name = ?, last_name = ?, phone = ?, 
                    date_of_birth = ?, gender = ?, blood_group = ?, 
                    marital_status = ?, occupation = ?, nationality = ?, religion = ?
                    WHERE id = ?";
            
            $stmt = $conn->prepare($sql);
            $stmt->bind_param('ssssssssssi', 
                $personal['first_name'],
                $personal['last_name'],
                $personal['phone'],
                $personal['date_of_birth'],
                $personal['gender'],
                $personal['blood_group'],
                $personal['marital_status'],
                $personal['occupation'],
                $personal['nationality'],
                $personal['religion'],
                $user['id']
            );
            
            if (!$stmt->execute()) {
                sendResponse(false, 'Failed to update profile', null, 500);
            }
            
            logActivity($user['id'], 'PROFILE_UPDATED', 'users', $user['id'], null, json_encode($personal));
        }
        
        // Update contact info
        if (isset($data['contact'])) {
            $contact = $data['contact'];
            
            // Check if contact info exists
            $sql = "SELECT id FROM contact_info WHERE patient_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param('i', $user['id']);
            $stmt->execute();
            $exists = $stmt->get_result()->num_rows > 0;
            
            if ($exists) {
                $sql = "UPDATE contact_info SET 
                        street_address = ?, city = ?, state = ?, postal_code = ?, 
                        country = ?, phone_primary = ?, email_primary = ?
                        WHERE patient_id = ?";
                
                $stmt = $conn->prepare($sql);
                $stmt->bind_param('sssssssi',
                    $contact['street_address'],
                    $contact['city'],
                    $contact['state'],
                    $contact['postal_code'],
                    $contact['country'],
                    $contact['phone_primary'],
                    $contact['email_primary'],
                    $user['id']
                );
            } else {
                $sql = "INSERT INTO contact_info 
                        (patient_id, street_address, city, state, postal_code, country, phone_primary, email_primary)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
                
                $stmt = $conn->prepare($sql);
                $stmt->bind_param('issssss',
                    $user['id'],
                    $contact['street_address'],
                    $contact['city'],
                    $contact['state'],
                    $contact['postal_code'],
                    $contact['country'],
                    $contact['phone_primary'],
                    $contact['email_primary']
                );
            }
            
            if (!$stmt->execute()) {
                sendResponse(false, 'Failed to update contact info', null, 500);
            }
        }
        
        // Update emergency contact
        if (isset($data['emergency'])) {
            $emergency = $data['emergency'];
            
            $sql = "SELECT id FROM emergency_contacts WHERE patient_id = ?";
            $stmt = $conn->prepare($sql);
            $stmt->bind_param('i', $user['id']);
            $stmt->execute();
            $exists = $stmt->get_result()->num_rows > 0;
            
            if ($exists) {
                $sql = "UPDATE emergency_contacts SET 
                        contact_name = ?, relationship = ?, phone_primary = ?, email = ?, address = ?
                        WHERE patient_id = ?";
                
                $stmt = $conn->prepare($sql);
                $stmt->bind_param('sssssi',
                    $emergency['contact_name'],
                    $emergency['relationship'],
                    $emergency['phone_primary'],
                    $emergency['email'],
                    $emergency['address'],
                    $user['id']
                );
            } else {
                $sql = "INSERT INTO emergency_contacts 
                        (patient_id, contact_name, relationship, phone_primary, email, address)
                        VALUES (?, ?, ?, ?, ?, ?)";
                
                $stmt = $conn->prepare($sql);
                $stmt->bind_param('isssss',
                    $user['id'],
                    $emergency['contact_name'],
                    $emergency['relationship'],
                    $emergency['phone_primary'],
                    $emergency['email'],
                    $emergency['address']
                );
            }
            
            if (!$stmt->execute()) {
                sendResponse(false, 'Failed to update emergency contact', null, 500);
            }
        }
        
        sendResponse(true, 'Profile updated successfully', null, 200);
    }

    /**
     * ENDPOINT: GET /api/patient/appointments
     * Get patient appointments
     */
    public function getAppointments() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        $limit = intval($_GET['limit'] ?? DEFAULT_LIMIT);
        $page = intval($_GET['page'] ?? DEFAULT_PAGE);
        $offset = ($page - 1) * $limit;
        
        // Get appointments
        $sql = "SELECT a.*, d.first_name, d.last_name, d.specialization, dept.department_name
                FROM appointments a
                JOIN doctors d ON a.doctor_id = d.id
                LEFT JOIN departments dept ON a.department_id = dept.id
                WHERE a.patient_id = ?
                ORDER BY a.appointment_date DESC
                LIMIT ? OFFSET ?";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('iii', $user['id'], $limit, $offset);
        $stmt->execute();
        $appointments = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get total count
        $sql = "SELECT COUNT(*) as total FROM appointments WHERE patient_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $total = $stmt->get_result()->fetch_assoc()['total'];
        
        $response = [
            'appointments' => $appointments,
            'pagination' => [
                'page' => $page,
                'limit' => $limit,
                'total' => $total,
                'pages' => ceil($total / $limit)
            ]
        ];
        
        sendResponse(true, 'Appointments retrieved successfully', $response, 200);
    }

    /**
     * ENDPOINT: GET /api/patient/prescriptions
     * Get patient prescriptions
     */
    public function getPrescriptions() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        $status = $_GET['status'] ?? null;
        
        $sql = "SELECT p.*, d.first_name, d.last_name FROM prescriptions p
                JOIN doctors d ON p.doctor_id = d.id
                WHERE p.patient_id = ?";
        
        if ($status) {
            $sql .= " AND p.status = '" . $conn->escape_string($status) . "'";
        }
        
        $sql .= " ORDER BY p.created_at DESC";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $prescriptions = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        sendResponse(true, 'Prescriptions retrieved successfully', $prescriptions, 200);
    }

    /**
     * ENDPOINT: GET /api/patient/medical-records
     * Get patient medical records
     */
    public function getMedicalRecords() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        // Get medical visits
        $sql = "SELECT mv.*, d.first_name, d.last_name, dept.department_name
                FROM medical_visits mv
                JOIN doctors d ON mv.doctor_id = d.id
                LEFT JOIN departments dept ON mv.department_id = dept.id
                WHERE mv.patient_id = ?
                ORDER BY mv.visit_date DESC";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $visits = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get vital signs
        $sql = "SELECT * FROM vital_signs WHERE patient_id = ? ORDER BY recorded_date DESC LIMIT 10";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $vitals = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get allergies
        $sql = "SELECT * FROM allergies WHERE patient_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $allergies = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get chronic conditions
        $sql = "SELECT * FROM chronic_conditions WHERE patient_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $conditions = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        $response = [
            'visits' => $visits,
            'vital_signs' => $vitals,
            'allergies' => $allergies,
            'chronic_conditions' => $conditions
        ];
        
        sendResponse(true, 'Medical records retrieved successfully', $response, 200);
    }

    /**
     * ENDPOINT: GET /api/patient/lab-tests
     * Get patient lab tests
     */
    public function getLabTests() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        $status = $_GET['status'] ?? null;
        
        $sql = "SELECT lt.*, d.first_name, d.last_name FROM lab_tests lt
                LEFT JOIN doctors d ON lt.doctor_id = d.id
                WHERE lt.patient_id = ?";
        
        if ($status) {
            $sql .= " AND lt.status = '" . $conn->escape_string($status) . "'";
        }
        
        $sql .= " ORDER BY lt.requested_date DESC";
        
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $labTests = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        sendResponse(true, 'Lab tests retrieved successfully', $labTests, 200);
    }

    /**
     * ENDPOINT: GET /api/patient/billing
     * Get patient billing information
     */
    public function getBilling() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        // Get invoices
        $sql = "SELECT * FROM billing WHERE patient_id = ? ORDER BY invoice_date DESC";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $invoices = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Get payment history
        $sql = "SELECT * FROM payments WHERE patient_id = ? ORDER BY payment_date DESC";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $payments = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        // Calculate summary
        $totalDue = array_sum(array_map(fn($inv) => $inv['status'] === 'Pending' ? $inv['amount'] : 0, $invoices));
        $totalPaid = array_sum(array_map(fn($pay) => $pay['amount'], $payments));
        
        $response = [
            'summary' => [
                'total_due' => $totalDue,
                'total_paid' => $totalPaid,
                'outstanding_balance' => $totalDue
            ],
            'invoices' => $invoices,
            'payments' => $payments
        ];
        
        sendResponse(true, 'Billing information retrieved successfully', $response, 200);
    }

    /**
     * ENDPOINT: GET /api/patient/insurance
     * Get patient insurance information
     */
    public function getInsurance() {
        $user = isAuthenticated();
        $conn = $this->db->getConnection();
        
        // Get insurance policy
        $sql = "SELECT * FROM insurance WHERE patient_id = ?";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $policy = $stmt->get_result()->fetch_assoc();
        
        if (!$policy) {
            sendResponse(true, 'No insurance policy found', null, 200);
        }
        
        // Get claims
        $sql = "SELECT * FROM insurance_claims WHERE patient_id = ? ORDER BY submitted_date DESC";
        $stmt = $conn->prepare($sql);
        $stmt->bind_param('i', $user['id']);
        $stmt->execute();
        $claims = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);
        
        $response = [
            'policy' => $policy,
            'claims' => $claims
        ];
        
        sendResponse(true, 'Insurance information retrieved successfully', $response, 200);
    }
}

// ============================================
// ROUTE HANDLER
// ============================================

$method = getMethod();
$patient = new PatientAPI();

if ($method === 'GET') {
    $action = $_GET['action'] ?? null;
    
    switch ($action) {
        case 'profile':
            $patient->getProfile();
            break;
        case 'appointments':
            $patient->getAppointments();
            break;
        case 'prescriptions':
            $patient->getPrescriptions();
            break;
        case 'medical-records':
            $patient->getMedicalRecords();
            break;
        case 'lab-tests':
            $patient->getLabTests();
            break;
        case 'billing':
            $patient->getBilling();
            break;
        case 'insurance':
            $patient->getInsurance();
            break;
        default:
            sendResponse(false, 'Invalid action', null, 400);
    }
} elseif ($method === 'PUT') {
    $action = $_GET['action'] ?? null;
    
    switch ($action) {
        case 'profile':
            $patient->updateProfile();
            break;
        default:
            sendResponse(false, 'Invalid action', null, 400);
    }
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}

?>