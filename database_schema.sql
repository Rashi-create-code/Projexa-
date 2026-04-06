-- ============================================
-- PATIENT MODULE - COMPLETE DATABASE SCHEMA
-- Database: patient_module_db
-- ============================================

CREATE DATABASE IF NOT EXISTS patient_module_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE patient_module_db;

-- ============================================
-- TABLE: users (patients)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      VARCHAR(30)  NOT NULL UNIQUE,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(150) NOT NULL UNIQUE,
    password        VARCHAR(255) NOT NULL,
    phone           VARCHAR(20)  NOT NULL,
    date_of_birth   DATE         DEFAULT NULL,
    gender          ENUM('Male','Female','Other') DEFAULT NULL,
    blood_group     VARCHAR(5)   DEFAULT NULL,
    marital_status  ENUM('Single','Married','Divorced','Widowed') DEFAULT NULL,
    occupation      VARCHAR(100) DEFAULT NULL,
    nationality     VARCHAR(100) DEFAULT NULL,
    religion        VARCHAR(100) DEFAULT NULL,
    avatar_url      VARCHAR(500) DEFAULT NULL,
    status          ENUM('Active','Inactive','Suspended') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLE: contact_info
-- ============================================
CREATE TABLE IF NOT EXISTS contact_info (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL UNIQUE,
    street_address  VARCHAR(255) DEFAULT NULL,
    city            VARCHAR(100) DEFAULT NULL,
    state           VARCHAR(100) DEFAULT NULL,
    postal_code     VARCHAR(20)  DEFAULT NULL,
    country         VARCHAR(100) DEFAULT 'India',
    phone_primary   VARCHAR(20)  DEFAULT NULL,
    phone_secondary VARCHAR(20)  DEFAULT NULL,
    email_primary   VARCHAR(150) DEFAULT NULL,
    email_secondary VARCHAR(150) DEFAULT NULL,
    fax             VARCHAR(20)  DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: emergency_contacts
-- ============================================
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL,
    contact_name    VARCHAR(150) NOT NULL,
    relationship    VARCHAR(80)  DEFAULT NULL,
    phone_primary   VARCHAR(20)  DEFAULT NULL,
    phone_secondary VARCHAR(20)  DEFAULT NULL,
    email           VARCHAR(150) DEFAULT NULL,
    address         VARCHAR(255) DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: departments
-- ============================================
CREATE TABLE IF NOT EXISTS departments (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    department_name VARCHAR(150) NOT NULL,
    description     TEXT         DEFAULT NULL,
    status          ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLE: doctors
-- ============================================
CREATE TABLE IF NOT EXISTS doctors (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    doctor_id       VARCHAR(30)  NOT NULL UNIQUE,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(150) DEFAULT NULL,
    phone           VARCHAR(20)  DEFAULT NULL,
    specialization  VARCHAR(150) DEFAULT NULL,
    qualification   VARCHAR(255) DEFAULT NULL,
    experience      VARCHAR(50)  DEFAULT NULL,
    department_id   INT          DEFAULT NULL,
    avatar_url      VARCHAR(500) DEFAULT NULL,
    rating          DECIMAL(3,1) DEFAULT 0.0,
    status          ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: appointments
-- ============================================
CREATE TABLE IF NOT EXISTS appointments (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    appointment_id      VARCHAR(30)  NOT NULL UNIQUE,
    patient_id          INT          NOT NULL,
    doctor_id           INT          NOT NULL,
    department_id       INT          DEFAULT NULL,
    appointment_date    DATE         NOT NULL,
    appointment_time    VARCHAR(10)  NOT NULL,
    reason_for_visit    TEXT         DEFAULT NULL,
    notes               TEXT         DEFAULT NULL,
    status              ENUM('Pending','Confirmed','Completed','Cancelled','Rescheduled') NOT NULL DEFAULT 'Pending',
    type                ENUM('Consultation','Follow-up','Emergency') DEFAULT 'Consultation',
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)   REFERENCES users(id)       ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)    REFERENCES doctors(id)     ON DELETE CASCADE,
    FOREIGN KEY (department_id)REFERENCES departments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: prescriptions
-- ============================================
CREATE TABLE IF NOT EXISTS prescriptions (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    prescription_id VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    doctor_id       INT          NOT NULL,
    appointment_id  INT          DEFAULT NULL,
    medicine_name   VARCHAR(200) NOT NULL,
    dosage          VARCHAR(100) DEFAULT NULL,
    frequency       VARCHAR(100) DEFAULT NULL,
    duration        VARCHAR(100) DEFAULT NULL,
    instructions    TEXT         DEFAULT NULL,
    start_date      DATE         DEFAULT NULL,
    end_date        DATE         DEFAULT NULL,
    status          ENUM('Active','Completed','Discontinued') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)    REFERENCES users(id)        ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)     REFERENCES doctors(id)      ON DELETE CASCADE,
    FOREIGN KEY (appointment_id)REFERENCES appointments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: lab_tests
-- ============================================
CREATE TABLE IF NOT EXISTS lab_tests (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    test_id         VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    doctor_id       INT          DEFAULT NULL,
    test_name       VARCHAR(200) NOT NULL,
    test_type       VARCHAR(100) DEFAULT NULL,
    requested_date  DATE         DEFAULT NULL,
    scheduled_date  DATE         DEFAULT NULL,
    completed_date  DATE         DEFAULT NULL,
    results         TEXT         DEFAULT NULL,
    notes           TEXT         DEFAULT NULL,
    status          ENUM('Pending','In Progress','Completed','Cancelled') NOT NULL DEFAULT 'Pending',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id)    ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: billing
-- ============================================
CREATE TABLE IF NOT EXISTS billing (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    invoice_id      VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    appointment_id  INT          DEFAULT NULL,
    description     VARCHAR(255) NOT NULL,
    amount          DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    invoice_date    DATE          NOT NULL,
    due_date        DATE          DEFAULT NULL,
    status          ENUM('Pending','Paid','Overdue','Cancelled') NOT NULL DEFAULT 'Pending',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)    REFERENCES users(id)        ON DELETE CASCADE,
    FOREIGN KEY (appointment_id)REFERENCES appointments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: payments
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    payment_id      VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    invoice_id      INT          DEFAULT NULL,
    amount          DECIMAL(10,2) NOT NULL,
    payment_date    DATE          NOT NULL,
    payment_method  ENUM('Cash','Credit Card','Debit Card','Bank Transfer','UPI','Insurance') DEFAULT 'Cash',
    transaction_id  VARCHAR(100) DEFAULT NULL,
    status          ENUM('Completed','Pending','Failed','Refunded') NOT NULL DEFAULT 'Completed',
    notes           TEXT         DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id)    ON DELETE CASCADE,
    FOREIGN KEY (invoice_id) REFERENCES billing(id)  ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: insurance
-- ============================================
CREATE TABLE IF NOT EXISTS insurance (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    patient_id          INT          NOT NULL,
    insurance_provider  VARCHAR(200) NOT NULL,
    policy_number       VARCHAR(100) NOT NULL UNIQUE,
    policy_type         VARCHAR(100) DEFAULT NULL,
    coverage_limit      DECIMAL(12,2) DEFAULT 0.00,
    annual_deductible   DECIMAL(10,2) DEFAULT 0.00,
    co_insurance        DECIMAL(5,2)  DEFAULT 0.00,
    start_date          DATE          DEFAULT NULL,
    expiry_date         DATE          DEFAULT NULL,
    status              ENUM('Active','Expired','Cancelled') NOT NULL DEFAULT 'Active',
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: insurance_claims
-- ============================================
CREATE TABLE IF NOT EXISTS insurance_claims (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    claim_id        VARCHAR(30)   NOT NULL UNIQUE,
    patient_id      INT           NOT NULL,
    insurance_id    INT           DEFAULT NULL,
    invoice_id      INT           DEFAULT NULL,
    claimed_amount  DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    approved_amount DECIMAL(10,2) DEFAULT 0.00,
    submitted_date  DATE          DEFAULT NULL,
    approved_date   DATE          DEFAULT NULL,
    settled_date    DATE          DEFAULT NULL,
    status          ENUM('Submitted','In Process','Approved','Settled','Rejected') NOT NULL DEFAULT 'Submitted',
    remarks         TEXT          DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)  REFERENCES users(id)    ON DELETE CASCADE,
    FOREIGN KEY (insurance_id)REFERENCES insurance(id) ON DELETE SET NULL,
    FOREIGN KEY (invoice_id)  REFERENCES billing(id)  ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: medical_visits
-- ============================================
CREATE TABLE IF NOT EXISTS medical_visits (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    visit_id        VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    doctor_id       INT          DEFAULT NULL,
    department_id   INT          DEFAULT NULL,
    appointment_id  INT          DEFAULT NULL,
    visit_date      DATE         NOT NULL,
    findings        TEXT         DEFAULT NULL,
    diagnosis       TEXT         DEFAULT NULL,
    treatment_plan  TEXT         DEFAULT NULL,
    next_follow_up  DATE         DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)    REFERENCES users(id)        ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)     REFERENCES doctors(id)      ON DELETE SET NULL,
    FOREIGN KEY (department_id) REFERENCES departments(id)  ON DELETE SET NULL,
    FOREIGN KEY (appointment_id)REFERENCES appointments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: vital_signs
-- ============================================
CREATE TABLE IF NOT EXISTS vital_signs (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL,
    blood_pressure  VARCHAR(20)  DEFAULT NULL,
    heart_rate      INT          DEFAULT NULL,
    weight          DECIMAL(5,2) DEFAULT NULL,
    height          DECIMAL(5,2) DEFAULT NULL,
    bmi             DECIMAL(5,2) DEFAULT NULL,
    temperature     DECIMAL(4,1) DEFAULT NULL,
    oxygen_saturation INT        DEFAULT NULL,
    recorded_date   DATE         NOT NULL,
    recorded_by     INT          DEFAULT NULL,
    notes           TEXT         DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id)   ON DELETE CASCADE,
    FOREIGN KEY (recorded_by)REFERENCES doctors(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: allergies
-- ============================================
CREATE TABLE IF NOT EXISTS allergies (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL,
    allergy_name    VARCHAR(150) NOT NULL,
    allergy_type    VARCHAR(100) DEFAULT NULL,
    severity        ENUM('Mild','Moderate','Severe') DEFAULT 'Mild',
    reaction        TEXT         DEFAULT NULL,
    status          ENUM('Active','Inactive') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: chronic_conditions
-- ============================================
CREATE TABLE IF NOT EXISTS chronic_conditions (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL,
    condition_name  VARCHAR(150) NOT NULL,
    description     TEXT         DEFAULT NULL,
    icd_code        VARCHAR(20)  DEFAULT NULL,
    start_date      DATE         DEFAULT NULL,
    status          ENUM('Active','Resolved','Managed') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: previous_surgeries
-- ============================================
CREATE TABLE IF NOT EXISTS previous_surgeries (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL,
    surgery_name    VARCHAR(150) NOT NULL,
    description     TEXT         DEFAULT NULL,
    surgery_date    DATE         DEFAULT NULL,
    hospital        VARCHAR(200) DEFAULT NULL,
    surgeon         VARCHAR(150) DEFAULT NULL,
    notes           TEXT         DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: medications  (current meds on profile)
-- ============================================
CREATE TABLE IF NOT EXISTS medications (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    patient_id      INT          NOT NULL,
    medication_name VARCHAR(200) NOT NULL,
    dosage          VARCHAR(100) DEFAULT NULL,
    frequency       VARCHAR(100) DEFAULT NULL,
    duration        VARCHAR(100) DEFAULT NULL,
    prescribed_by   VARCHAR(150) DEFAULT NULL,
    start_date      DATE         DEFAULT NULL,
    end_date        DATE         DEFAULT NULL,
    status          ENUM('Active','Stopped','Completed') NOT NULL DEFAULT 'Active',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: documents
-- ============================================
CREATE TABLE IF NOT EXISTS documents (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    document_id     VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    document_name   VARCHAR(255) NOT NULL,
    document_type   ENUM('lab_report','medical_report','xray','prescription','insurance','other') DEFAULT 'other',
    file_path       VARCHAR(500) DEFAULT NULL,
    file_size       BIGINT       DEFAULT NULL,
    mime_type       VARCHAR(100) DEFAULT NULL,
    uploaded_date   DATE         NOT NULL,
    status          ENUM('Active','Archived','Deleted') NOT NULL DEFAULT 'Active',
    uploaded_by     INT          DEFAULT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: feedback
-- ============================================
CREATE TABLE IF NOT EXISTS feedback (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    feedback_id     VARCHAR(30)  NOT NULL UNIQUE,
    patient_id      INT          NOT NULL,
    doctor_id       INT          NOT NULL,
    appointment_id  INT          DEFAULT NULL,
    rating          TINYINT      NOT NULL CHECK (rating BETWEEN 1 AND 5),
    comments        TEXT         DEFAULT NULL,
    submitted_date  DATE         DEFAULT NULL,
    status          ENUM('Pending','Published','Rejected') NOT NULL DEFAULT 'Pending',
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id)    REFERENCES users(id)        ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)     REFERENCES doctors(id)      ON DELETE CASCADE,
    FOREIGN KEY (appointment_id)REFERENCES appointments(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ============================================
-- TABLE: login_history
-- ============================================
CREATE TABLE IF NOT EXISTS login_history (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          NOT NULL,
    user_type   VARCHAR(50)  DEFAULT 'Patient',
    ip_address  VARCHAR(45)  DEFAULT NULL,
    user_agent  VARCHAR(500) DEFAULT NULL,
    status      ENUM('Success','Failed') NOT NULL DEFAULT 'Success',
    login_time  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    logout_time TIMESTAMP NULL DEFAULT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================
-- TABLE: audit_logs
-- ============================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          DEFAULT NULL,
    action      VARCHAR(100) NOT NULL,
    table_name  VARCHAR(100) DEFAULT NULL,
    record_id   INT          DEFAULT NULL,
    old_value   TEXT         DEFAULT NULL,
    new_value   TEXT         DEFAULT NULL,
    ip_address  VARCHAR(45)  DEFAULT NULL,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- SEED DATA
-- ============================================

-- Departments
INSERT INTO departments (department_name, description) VALUES
('Cardiology',      'Heart and cardiovascular disease'),
('Orthopedics',     'Bone and joint disorders'),
('Neurology',       'Nervous system and brain disorders'),
('Dermatology',     'Skin disorders'),
('General Medicine','General health and medical care'),
('Ophthalmology',   'Eye care and disorders'),
('Endocrinology',   'Hormonal and metabolic disorders');

-- Doctors
INSERT INTO doctors (doctor_id, first_name, last_name, email, phone, specialization, qualification, experience, department_id, avatar_url, rating) VALUES
('DOC-001', 'Sarah',  'Lee',    'sarah.lee@hospital.com',    '+91 98100 11001', 'Cardiologist',       'MD, DM Cardiology',      '10+ years', 1, 'https://i.pravatar.cc/150?img=2', 4.8),
('DOC-002', 'James',  'Wilson', 'james.wilson@hospital.com', '+91 98100 11002', 'Cardiologist',       'MD Cardiology',          '8+ years',  1, 'https://i.pravatar.cc/150?img=3', 4.6),
('DOC-003', 'Maria',  'Garcia', 'maria.garcia@hospital.com', '+91 98100 11003', 'General Physician',  'MD General Medicine',    '12+ years', 5, 'https://i.pravatar.cc/150?img=4', 4.9),
('DOC-004', 'Raj',    'Sharma', 'raj.sharma@hospital.com',   '+91 98100 11004', 'Neurologist',        'MD, DM Neurology',       '9+ years',  3, 'https://i.pravatar.cc/150?img=5', 4.7),
('DOC-005', 'Priya',  'Nair',   'priya.nair@hospital.com',   '+91 98100 11005', 'Dermatologist',      'MD Dermatology',         '7+ years',  4, 'https://i.pravatar.cc/150?img=6', 4.5);

-- Demo patient user  (password: password123)
INSERT INTO users (patient_id, first_name, last_name, email, password, phone, date_of_birth, gender, blood_group, marital_status, occupation, nationality, religion, avatar_url, status) VALUES
('PAT-20240001', 'John', 'Doe', 'john.doe@email.com',
 '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password: password123
 '+91 98765 43210', '1979-01-15', 'Male', 'O+', 'Married', 'Software Engineer', 'Indian', 'Hindu',
 'https://i.pravatar.cc/150?img=1', 'Active');

-- Contact info for demo patient
INSERT INTO contact_info (patient_id, street_address, city, state, postal_code, country, phone_primary, phone_secondary, email_primary) VALUES
(1, '123 Main Street', 'New Delhi', 'Delhi', '110001', 'India', '+91 98765 43210', '+91 98765 43211', 'john.doe@email.com');

-- Emergency contact for demo patient
INSERT INTO emergency_contacts (patient_id, contact_name, relationship, phone_primary, phone_secondary, email, address) VALUES
(1, 'Jane Doe', 'Wife', '+91 98765 43211', '+91 98765 43212', 'jane.doe@email.com', '123 Main Street, New Delhi, Delhi 110001');

-- Allergies for demo patient
INSERT INTO allergies (patient_id, allergy_name, allergy_type, severity, reaction) VALUES
(1, 'Penicillin', 'Antibiotic', 'Severe',   'Severe anaphylactic reaction'),
(1, 'Shellfish',  'Food',       'Moderate', 'Hives and swelling');

-- Chronic conditions
INSERT INTO chronic_conditions (patient_id, condition_name, description, icd_code, start_date, status) VALUES
(1, 'Hypertension',    'High blood pressure',   'I10',   '2020-03-15', 'Active'),
(1, 'Diabetes Type 2', 'Blood sugar disorder',  'E11.9', '2018-06-20', 'Active');

-- Previous surgeries
INSERT INTO previous_surgeries (patient_id, surgery_name, description, surgery_date, hospital, surgeon) VALUES
(1, 'Appendectomy',    'Appendix removal',              '2005-06-15', 'City Hospital',    'Dr. Smith'),
(1, 'Cataract Surgery','Left eye cataract removal',     '2018-10-20', 'Eye Care Center',  'Dr. Johnson');

-- Appointments
INSERT INTO appointments (appointment_id, patient_id, doctor_id, department_id, appointment_date, appointment_time, reason_for_visit, status, type) VALUES
('APT-20240001', 1, 1, 1, DATE_ADD(CURDATE(), INTERVAL  5 DAY), '10:00', 'Regular cardiac checkup',    'Confirmed',  'Consultation'),
('APT-20240002', 1, 2, 1, DATE_ADD(CURDATE(), INTERVAL 10 DAY), '14:30', 'Review ECG test results',    'Pending',    'Follow-up'),
('APT-20240003', 1, 3, 5, DATE_SUB(CURDATE(), INTERVAL  7 DAY), '09:00', 'General checkup',            'Completed',  'Consultation'),
('APT-20240004', 1, 3, 5, DATE_SUB(CURDATE(), INTERVAL 30 DAY), '11:00', 'Routine health review',      'Completed',  'Consultation');

-- Prescriptions
INSERT INTO prescriptions (prescription_id, patient_id, doctor_id, appointment_id, medicine_name, dosage, frequency, duration, instructions, start_date, end_date, status) VALUES
('PRE-20240001', 1, 1, 1, 'Aspirin',    '500mg',   'Once daily',  '30 days', 'Take with food',                  CURDATE(), DATE_ADD(CURDATE(), INTERVAL 30 DAY), 'Active'),
('PRE-20240002', 1, 3, 3, 'Lisinopril', '10mg',    'Twice daily', '90 days', 'Take in morning and evening',     DATE_SUB(CURDATE(), INTERVAL 7 DAY),  DATE_ADD(CURDATE(), INTERVAL 83 DAY), 'Active'),
('PRE-20240003', 1, 3, 3, 'Metformin',  '1000mg',  'Twice daily', '60 days', 'Take with meals',                 DATE_SUB(CURDATE(), INTERVAL 7 DAY),  DATE_ADD(CURDATE(), INTERVAL 53 DAY), 'Active'),
('PRE-20240004', 1, 3, 4, 'Paracetamol','500mg',   'As needed',   '7 days',  'Take only when fever/pain',       DATE_SUB(CURDATE(), INTERVAL 30 DAY), DATE_SUB(CURDATE(), INTERVAL 23 DAY), 'Completed');

-- Lab tests
INSERT INTO lab_tests (test_id, patient_id, doctor_id, test_name, test_type, requested_date, scheduled_date, status) VALUES
('LAB-20240001', 1, 1, 'Blood Test - Complete Blood Count', 'Hematology',    CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'Pending'),
('LAB-20240002', 1, 3, 'Thyroid Test - TSH',               'Endocrinology', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'Pending'),
('LAB-20240003', 1, 3, 'Blood Test - Lipid Profile',       'Biochemistry',  DATE_SUB(CURDATE(), INTERVAL 15 DAY), DATE_SUB(CURDATE(), INTERVAL 13 DAY), 'Completed');

UPDATE lab_tests SET completed_date = DATE_SUB(CURDATE(), INTERVAL 13 DAY),
    results = 'Hemoglobin: 13.5 g/dL | WBC: 7.2×10^9/L | Platelets: 250×10^9/L — All within normal range.'
WHERE test_id = 'LAB-20240003';

-- Billing
INSERT INTO billing (invoice_id, patient_id, appointment_id, description, amount, invoice_date, due_date, status) VALUES
('INV-20240001', 1, 1, 'Cardiology Consultation + ECG',  500.00,  CURDATE(),                            DATE_ADD(CURDATE(), INTERVAL 15 DAY), 'Pending'),
('INV-20240002', 1, NULL,'Lab Tests - Blood & Thyroid',  350.00,  CURDATE(),                            DATE_ADD(CURDATE(), INTERVAL 15 DAY), 'Pending'),
('INV-20240003', 1, 3,  'General Checkup + Medicines',   1600.00, DATE_SUB(CURDATE(), INTERVAL 7 DAY),  DATE_ADD(CURDATE(), INTERVAL  8 DAY), 'Pending'),
('INV-20240004', 1, 4,  'Routine Consultation',          300.00,  DATE_SUB(CURDATE(), INTERVAL 30 DAY), DATE_SUB(CURDATE(), INTERVAL 15 DAY), 'Paid');

-- Payments
INSERT INTO payments (payment_id, patient_id, invoice_id, amount, payment_date, payment_method, transaction_id, status) VALUES
('PAY-20240001', 1, 4, 300.00,  DATE_SUB(CURDATE(), INTERVAL 28 DAY), 'Credit Card',   'TXN-2024-001', 'Completed'),
('PAY-20240002', 1, NULL, 1200.00, DATE_SUB(CURDATE(), INTERVAL 15 DAY), 'Bank Transfer', 'TXN-2024-002', 'Completed');

-- Insurance
INSERT INTO insurance (patient_id, insurance_provider, policy_number, policy_type, coverage_limit, annual_deductible, co_insurance, start_date, expiry_date, status) VALUES
(1, 'HealthCare Insurance Ltd.', 'HCP-987654321', 'Family Comprehensive', 500000.00, 1000.00, 20.00, '2024-01-01', '2024-12-31', 'Active');

-- Insurance claims
INSERT INTO insurance_claims (claim_id, patient_id, insurance_id, invoice_id, claimed_amount, submitted_date, status) VALUES
('CLM-20240001', 1, 1, 1, 500.00,  CURDATE(),                           'In Process'),
('CLM-20240002', 1, 1, 4, 300.00,  DATE_SUB(CURDATE(), INTERVAL 25 DAY),'Approved');

-- Medical visits
INSERT INTO medical_visits (visit_id, patient_id, doctor_id, department_id, appointment_id, visit_date, findings, diagnosis, next_follow_up) VALUES
('VIS-20240001', 1, 1, 1, 3, DATE_SUB(CURDATE(), INTERVAL 7 DAY),  'Heart rhythm normal, no abnormalities detected.', 'Hypertension - Controlled',DATE_ADD(CURDATE(), INTERVAL 23 DAY)),
('VIS-20240002', 1, 3, 5, 4, DATE_SUB(CURDATE(), INTERVAL 30 DAY), 'Routine checkup — all parameters within normal range.', 'Healthy — Continue current medications.', DATE_ADD(CURDATE(), INTERVAL 60 DAY));

-- Vital signs
INSERT INTO vital_signs (patient_id, blood_pressure, heart_rate, weight, height, bmi, temperature, oxygen_saturation, recorded_date, recorded_by) VALUES
(1, '120/80', 72, 75.00, 175.00, 24.5, 36.8, 98, DATE_SUB(CURDATE(), INTERVAL 7 DAY),  1),
(1, '124/82', 76, 75.50, 175.00, 24.7, 37.0, 97, DATE_SUB(CURDATE(), INTERVAL 30 DAY), 3);

-- Documents
INSERT INTO documents (document_id, patient_id, document_name, document_type, file_size, mime_type, uploaded_date, status) VALUES
('DOC-20240001', 1, 'blood_test_report.pdf',  'lab_report',     235520, 'application/pdf', DATE_SUB(CURDATE(), INTERVAL 13 DAY), 'Active'),
('DOC-20240002', 1, 'cardiology_report.pdf',  'medical_report', 188416, 'application/pdf', DATE_SUB(CURDATE(), INTERVAL 7 DAY),  'Active'),
('DOC-20240003', 1, 'chest_xray.jpg',         'xray',           546816, 'image/jpeg',      DATE_SUB(CURDATE(), INTERVAL 20 DAY), 'Active');

-- Medications (current meds list on profile)
INSERT INTO medications (patient_id, medication_name, dosage, frequency, prescribed_by, start_date, status) VALUES
(1, 'Aspirin',    '500mg',  'Once daily',  'Dr. Sarah Lee',   CURDATE(),                           'Active'),
(1, 'Lisinopril', '10mg',   'Twice daily', 'Dr. Maria Garcia',DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'Active'),
(1, 'Metformin',  '1000mg', 'Twice daily', 'Dr. Maria Garcia',DATE_SUB(CURDATE(), INTERVAL 7 DAY), 'Active');

-- Feedback
INSERT INTO feedback (feedback_id, patient_id, doctor_id, appointment_id, rating, comments, submitted_date, status) VALUES
('FBK-20240001', 1, 1, 3, 5, 'Excellent consultation. Very professional and thorough.',   DATE_SUB(CURDATE(), INTERVAL 7 DAY),  'Published'),
('FBK-20240002', 1, 3, 4, 4, 'Good service. Waited a bit longer than expected.',          DATE_SUB(CURDATE(), INTERVAL 30 DAY), 'Published');