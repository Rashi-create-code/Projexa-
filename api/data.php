<?php
// ============================================
// PATIENT MODULE - DATA API
// ============================================
// File: api/data.php

require_once 'config.php';

class DataAPI {
    private $db;
    private $user;

    public function __construct() {
        $this->db   = Database::getInstance();
        $this->user = isAuthenticated();
    }

    // ============================================
    // DASHBOARD
    // ============================================
    public function getDashboard() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare("SELECT COUNT(*) as count FROM appointments
            WHERE patient_id = ? AND appointment_date >= CURDATE() AND status != 'Cancelled'");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $upcomingApts = (int)$stmt->get_result()->fetch_assoc()['count'];

        $stmt = $conn->prepare("SELECT COUNT(*) as count FROM prescriptions WHERE patient_id = ? AND status = 'Active'");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $activePrescriptions = (int)$stmt->get_result()->fetch_assoc()['count'];

        $stmt = $conn->prepare("SELECT COUNT(*) as count FROM lab_tests WHERE patient_id = ? AND status = 'Pending'");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $pendingTests = (int)$stmt->get_result()->fetch_assoc()['count'];

        $stmt = $conn->prepare("SELECT COALESCE(SUM(amount),0) as total FROM billing WHERE patient_id = ? AND status = 'Pending'");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $totalDue = (float)$stmt->get_result()->fetch_assoc()['total'];

        $stmt = $conn->prepare(
            "SELECT a.*, CONCAT(d.first_name,' ',d.last_name) as doctor,
             dept.department_name as department
             FROM appointments a
             LEFT JOIN doctors d        ON d.id    = a.doctor_id
             LEFT JOIN departments dept ON dept.id = a.department_id
             WHERE a.patient_id = ? ORDER BY a.appointment_date DESC LIMIT 5"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $recentApts = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare(
            "SELECT p.*, CONCAT(d.first_name,' ',d.last_name) as doctor_name
             FROM prescriptions p
             LEFT JOIN doctors d ON d.id = p.doctor_id
             WHERE p.patient_id = ? AND p.status = 'Active' LIMIT 3"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $recentPrescriptions = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare(
            "SELECT mv.visit_date, CONCAT(d.first_name,' ',d.last_name) as doctor
             FROM medical_visits mv
             LEFT JOIN doctors d ON d.id = mv.doctor_id
             WHERE mv.patient_id = ? ORDER BY mv.visit_date DESC LIMIT 1"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $lastVisit = $stmt->get_result()->fetch_assoc();

        $stmt = $conn->prepare("SELECT * FROM vital_signs WHERE patient_id = ? ORDER BY recorded_date DESC LIMIT 1");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $vitals = $stmt->get_result()->fetch_assoc();

        sendResponse(true, 'Dashboard fetched', [
            'stats' => [
                'upcomingAppointments' => $upcomingApts,
                'activePrescriptions'  => $activePrescriptions,
                'pendingTests'         => $pendingTests,
                'totalDue'             => $totalDue
            ],
            'recentAppointments'  => $recentApts,
            'recentPrescriptions' => $recentPrescriptions,
            'lastVisit'           => $lastVisit,
            'vitals'              => $vitals
        ]);
    }

    // ============================================
    // PROFILE
    // ============================================
    public function getProfile() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare(
            "SELECT u.*, ci.street_address, ci.city, ci.state,
             ci.postal_code, ci.country, ci.phone_secondary, ci.email_secondary,
             ec.contact_name  as emergency_name,
             ec.relationship  as emergency_relationship,
             ec.phone_primary as emergency_phone,
             ec.phone_secondary as emergency_phone2,
             ec.email         as emergency_email,
             ec.address       as emergency_address
             FROM users u
             LEFT JOIN contact_info       ci ON ci.patient_id = u.id
             LEFT JOIN emergency_contacts ec ON ec.patient_id = u.id
             WHERE u.id = ?"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $profile = $stmt->get_result()->fetch_assoc();
        unset($profile['password']);

        $stmt = $conn->prepare("SELECT * FROM allergies WHERE patient_id = ?");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $allergies = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare("SELECT * FROM chronic_conditions WHERE patient_id = ?");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $conditions = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare("SELECT * FROM previous_surgeries WHERE patient_id = ?");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $surgeries = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare("SELECT * FROM medications WHERE patient_id = ? AND status = 'Active'");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $medications = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Profile fetched', [
            'personal'           => $profile,
            'allergies'          => $allergies,
            'chronicConditions'  => $conditions,
            'previousSurgeries'  => $surgeries,
            'currentMedications' => $medications
        ]);
    }

    // ============================================
    // APPOINTMENTS
    // ============================================
    public function getAppointments() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare(
            "SELECT a.*, CONCAT(d.first_name,' ',d.last_name) as doctor,
             dept.department_name as department
             FROM appointments a
             LEFT JOIN doctors d        ON d.id    = a.doctor_id
             LEFT JOIN departments dept ON dept.id = a.department_id
             WHERE a.patient_id = ? ORDER BY a.appointment_date DESC"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $appointments = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $doctors     = $conn->query("SELECT * FROM doctors WHERE status = 'Active'")->fetch_all(MYSQLI_ASSOC);
        $departments = $conn->query("SELECT * FROM departments WHERE status = 'Active'")->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Appointments fetched', [
            'appointments' => $appointments,
            'doctors'      => $doctors,
            'departments'  => $departments
        ]);
    }

    public function bookAppointment() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];
        $data   = getRequestData();

        validateRequired($data, ['doctor_id', 'appointment_date', 'appointment_time']);

        $aptId    = generateUniqueId('APT');
        $doctorId = (int)$data['doctor_id'];
        $deptId   = (!empty($data['department_id'])) ? (int)$data['department_id'] : null;
        $aptDate  = sanitizeInput($data['appointment_date']);
        $aptTime  = sanitizeInput($data['appointment_time']);
        $reason   = sanitizeInput($data['reason'] ?? '');

        $stmt = $conn->prepare(
            "INSERT INTO appointments (appointment_id, patient_id, doctor_id, department_id,
             appointment_date, appointment_time, reason_for_visit, status)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending')"
        );
        $stmt->bind_param('siiisss', $aptId, $userId, $doctorId, $deptId, $aptDate, $aptTime, $reason);

        if (!$stmt->execute()) {
            sendResponse(false, 'Failed to book appointment', null, 500);
        }

        logActivity($userId, 'APPOINTMENT_BOOKED', 'appointments', $conn->insert_id, null, $aptId);
        sendResponse(true, 'Appointment booked successfully', ['appointment_id' => $aptId], 201);
    }

    // ============================================
    // PRESCRIPTIONS
    // ============================================
    public function getPrescriptions() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare(
            "SELECT p.*, CONCAT(d.first_name,' ',d.last_name) as doctor_name
             FROM prescriptions p
             LEFT JOIN doctors d ON d.id = p.doctor_id
             WHERE p.patient_id = ? ORDER BY p.created_at DESC"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $prescriptions = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Prescriptions fetched', $prescriptions);
    }

    // ============================================
    // LAB TESTS
    // ============================================
    public function getLabTests() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare("SELECT * FROM lab_tests WHERE patient_id = ? ORDER BY created_at DESC");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $tests = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Lab tests fetched', $tests);
    }

    public function requestLabTest() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];
        $data   = getRequestData();

        validateRequired($data, ['test_name']);

        $testId        = generateUniqueId('LAB');
        $testName      = sanitizeInput($data['test_name']);
        $testType      = sanitizeInput($data['test_type'] ?? '');
        $scheduledDate = sanitizeInput($data['scheduled_date'] ?? date('Y-m-d'));
        $requestedDate = date('Y-m-d');

        $stmt = $conn->prepare(
            "INSERT INTO lab_tests (test_id, patient_id, test_name, test_type,
             requested_date, scheduled_date, status)
             VALUES (?, ?, ?, ?, ?, ?, 'Pending')"
        );
        $stmt->bind_param('sissss', $testId, $userId, $testName, $testType, $requestedDate, $scheduledDate);

        if (!$stmt->execute()) {
            sendResponse(false, 'Failed to request lab test', null, 500);
        }

        logActivity($userId, 'LAB_TEST_REQUESTED', 'lab_tests', $conn->insert_id, null, $testId);
        sendResponse(true, 'Lab test requested successfully', ['test_id' => $testId], 201);
    }

    // ============================================
    // BILLING
    // ============================================
    public function getBilling() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare("SELECT * FROM billing WHERE patient_id = ? ORDER BY created_at DESC");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $invoices = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare(
            "SELECT p.*, b.invoice_id as invoice_ref
             FROM payments p
             LEFT JOIN billing b ON b.id = p.invoice_id
             WHERE p.patient_id = ? ORDER BY p.payment_date DESC"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $payments = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $pending  = array_filter($invoices, fn($i) => $i['status'] === 'Pending');
        $totalDue  = (float)array_sum(array_column(array_values($pending), 'amount'));
        $totalPaid = (float)array_sum(array_column($payments, 'amount'));

        sendResponse(true, 'Billing fetched', [
            'summary' => [
                'totalDue'        => $totalDue,
                'totalPaid'       => $totalPaid,
                'pendingInvoices' => count($pending)
            ],
            'invoices'       => $invoices,
            'paymentHistory' => $payments
        ]);
    }

    // ============================================
    // INSURANCE
    // ============================================
    public function getInsurance() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare("SELECT * FROM insurance WHERE patient_id = ? LIMIT 1");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $policy = $stmt->get_result()->fetch_assoc();

        $stmt = $conn->prepare("SELECT * FROM insurance_claims WHERE patient_id = ? ORDER BY created_at DESC");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $claims = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Insurance fetched', [
            'policy' => $policy,
            'claims' => $claims
        ]);
    }

    // ============================================
    // MEDICAL RECORDS
    // ============================================
    public function getMedicalRecords() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare(
            "SELECT mv.*, CONCAT(d.first_name,' ',d.last_name) as doctor,
             dept.department_name as department
             FROM medical_visits mv
             LEFT JOIN doctors d        ON d.id    = mv.doctor_id
             LEFT JOIN departments dept ON dept.id = mv.department_id
             WHERE mv.patient_id = ? ORDER BY mv.visit_date DESC"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $visits = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare("SELECT * FROM vital_signs WHERE patient_id = ? ORDER BY recorded_date DESC LIMIT 10");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $vitals = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $stmt = $conn->prepare("SELECT * FROM chronic_conditions WHERE patient_id = ?");
        $stmt->bind_param('i', $userId); $stmt->execute();
        $conditions = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Medical records fetched', [
            'visits'     => $visits,
            'vitalSigns' => $vitals,
            'conditions' => $conditions
        ]);
    }

    // ============================================
    // DOCUMENTS
    // ============================================
    public function getDocuments() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare(
            "SELECT * FROM documents WHERE patient_id = ? AND status != 'Deleted' ORDER BY created_at DESC"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $docs = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Documents fetched', $docs);
    }

    // ============================================
    // FEEDBACK
    // ============================================
    public function getFeedback() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];

        $stmt = $conn->prepare(
            "SELECT f.*, CONCAT(d.first_name,' ',d.last_name) as doctor_name
             FROM feedback f
             LEFT JOIN doctors d ON d.id = f.doctor_id
             WHERE f.patient_id = ? ORDER BY f.created_at DESC"
        );
        $stmt->bind_param('i', $userId); $stmt->execute();
        $feedback = $stmt->get_result()->fetch_all(MYSQLI_ASSOC);

        $doctors = $conn->query("SELECT * FROM doctors WHERE status = 'Active'")->fetch_all(MYSQLI_ASSOC);

        sendResponse(true, 'Feedback fetched', [
            'feedback' => $feedback,
            'doctors'  => $doctors
        ]);
    }

    public function submitFeedback() {
        $conn   = $this->db->getConnection();
        $userId = $this->user['id'];
        $data   = getRequestData();

        validateRequired($data, ['doctor_id', 'rating']);

        $fbId          = generateUniqueId('FBK');
        $doctorId      = (int)$data['doctor_id'];
        $rating        = (int)$data['rating'];
        $comments      = sanitizeInput($data['comments'] ?? '');
        $aptId         = (!empty($data['appointment_id'])) ? (int)$data['appointment_id'] : null;
        $submittedDate = date('Y-m-d');

        // FIXED: was 'siiiiiss' (8 types, 7 vars) — correct is 'siiiiss' (7 types, 7 vars)
        $stmt = $conn->prepare(
            "INSERT INTO feedback
             (feedback_id, patient_id, doctor_id, appointment_id, rating, comments, submitted_date, status)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'Pending')"
        );
        $stmt->bind_param('siiiiss', $fbId, $userId, $doctorId, $aptId, $rating, $comments, $submittedDate);

        if (!$stmt->execute()) {
            sendResponse(false, 'Failed to submit feedback', null, 500);
        }

        logActivity($userId, 'FEEDBACK_SUBMITTED', 'feedback', $conn->insert_id, null, $fbId);
        sendResponse(true, 'Feedback submitted successfully', null, 201);
    }
}

// ============================================
// ROUTE HANDLER
// ============================================
$method = getMethod();
$action = $_GET['action'] ?? null;

if ($method === 'GET') {
    $api = new DataAPI();
    switch ($action) {
        case 'dashboard':     $api->getDashboard();      break;
        case 'profile':       $api->getProfile();        break;
        case 'appointments':  $api->getAppointments();   break;
        case 'prescriptions': $api->getPrescriptions();  break;
        case 'labtests':      $api->getLabTests();       break;
        case 'billing':       $api->getBilling();        break;
        case 'insurance':     $api->getInsurance();      break;
        case 'medical':       $api->getMedicalRecords(); break;
        case 'documents':     $api->getDocuments();      break;
        case 'feedback':      $api->getFeedback();       break;
        default: sendResponse(false, 'Invalid action', null, 400);
    }
} elseif ($method === 'POST') {
    $api = new DataAPI();
    switch ($action) {
        case 'book-appointment': $api->bookAppointment(); break;
        case 'request-labtest':  $api->requestLabTest();  break;
        case 'submit-feedback':  $api->submitFeedback();  break;
        default: sendResponse(false, 'Invalid action', null, 400);
    }
} else {
    sendResponse(false, 'Method not allowed', null, 405);
}
?>