-- ============================================
-- PATIENT MODULE DATABASE SCHEMA
-- ============================================
-- MySQL Database for Hospital Management System

-- Create Database
CREATE DATABASE IF NOT EXISTS patient_module_db;
USE patient_module_db;

-- ============================================
-- 1. USERS TABLE (Patient Accounts)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id VARCHAR(50) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    date_of_birth DATE,
    gender ENUM('Male', 'Female', 'Other'),
    blood_group VARCHAR(5),
    marital_status VARCHAR(50),
    occupation VARCHAR(100),
    nationality VARCHAR(50),
    religion VARCHAR(50),
    avatar_url VARCHAR(255),
    status ENUM('Active', 'Inactive', 'Suspended') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- 2. CONTACT INFORMATION TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS contact_info (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    street_address VARCHAR(255),
    city VARCHAR(100),
    state VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100),
    phone_primary VARCHAR(20),
    phone_secondary VARCHAR(20),
    email_primary VARCHAR(100),
    email_secondary VARCHAR(100),
    fax VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 3. EMERGENCY CONTACTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    contact_name VARCHAR(100),
    relationship VARCHAR(50),
    phone_primary VARCHAR(20),
    phone_secondary VARCHAR(20),
    email VARCHAR(100),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 4. ALLERGIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS allergies (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    allergy_name VARCHAR(100) NOT NULL,
    allergy_type VARCHAR(50),
    severity ENUM('Mild', 'Moderate', 'Severe') DEFAULT 'Moderate',
    reaction TEXT,
    discovered_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 5. CHRONIC CONDITIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS chronic_conditions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    condition_name VARCHAR(100) NOT NULL,
    description TEXT,
    icd_code VARCHAR(20),
    status ENUM('Active', 'Inactive', 'Resolved') DEFAULT 'Active',
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 6. PREVIOUS SURGERIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS previous_surgeries (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    surgery_name VARCHAR(100) NOT NULL,
    description TEXT,
    surgery_date DATE NOT NULL,
    hospital_name VARCHAR(150),
    surgeon_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 7. MEDICATIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS medications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    medication_name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(100),
    duration VARCHAR(50),
    start_date DATE,
    end_date DATE,
    prescribed_by VARCHAR(100),
    status ENUM('Active', 'Inactive', 'Discontinued') DEFAULT 'Active',
    instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 8. DOCTORS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS doctors (
    id INT PRIMARY KEY AUTO_INCREMENT,
    doctor_id VARCHAR(50) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    specialization VARCHAR(100),
    experience_years INT,
    qualification VARCHAR(255),
    avatar_url VARCHAR(255),
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- 9. DEPARTMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS departments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(100) NOT NULL,
    description TEXT,
    head_doctor_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (head_doctor_id) REFERENCES doctors(id)
);

-- ============================================
-- 10. APPOINTMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS appointments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    appointment_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    department_id INT,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    reason_for_visit TEXT,
    status ENUM('Confirmed', 'Pending', 'Completed', 'Cancelled', 'No-Show') DEFAULT 'Pending',
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id),
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- ============================================
-- 11. PRESCRIPTIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS prescriptions (
    id INT PRIMARY KEY AUTO_INCREMENT,
    prescription_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_id INT,
    medicine_name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(100),
    duration VARCHAR(50),
    start_date DATE,
    end_date DATE,
    instructions TEXT,
    status ENUM('Active', 'Inactive', 'Completed') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);

-- ============================================
-- 12. LAB TESTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS lab_tests (
    id INT PRIMARY KEY AUTO_INCREMENT,
    test_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    doctor_id INT,
    test_name VARCHAR(100) NOT NULL,
    test_type VARCHAR(50),
    requested_date DATE,
    scheduled_date DATE,
    completed_date DATE,
    status ENUM('Pending', 'In Progress', 'Completed', 'Cancelled') DEFAULT 'Pending',
    results TEXT,
    normal_range VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id)
);

-- ============================================
-- 13. VITAL SIGNS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS vital_signs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    blood_pressure VARCHAR(20),
    heart_rate INT,
    temperature DECIMAL(5,2),
    weight DECIMAL(8,2),
    height DECIMAL(8,2),
    bmi DECIMAL(8,2),
    recorded_date DATE,
    recorded_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 14. MEDICAL VISITS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS medical_visits (
    id INT PRIMARY KEY AUTO_INCREMENT,
    visit_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    visit_date DATE NOT NULL,
    department_id INT,
    findings TEXT,
    diagnosis TEXT,
    treatment_plan TEXT,
    next_followup DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id),
    FOREIGN KEY (department_id) REFERENCES departments(id)
);

-- ============================================
-- 15. BILLING TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS billing (
    id INT PRIMARY KEY AUTO_INCREMENT,
    invoice_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    visit_id INT,
    appointment_id INT,
    description TEXT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    invoice_date DATE NOT NULL,
    due_date DATE,
    status ENUM('Pending', 'Paid', 'Overdue', 'Cancelled') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 16. PAYMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS payments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    payment_id VARCHAR(50) UNIQUE NOT NULL,
    invoice_id INT NOT NULL,
    patient_id INT NOT NULL,
    payment_date DATE NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_method ENUM('Credit Card', 'Debit Card', 'Bank Transfer', 'Cash') DEFAULT 'Cash',
    transaction_id VARCHAR(100),
    status ENUM('Completed', 'Pending', 'Failed') DEFAULT 'Completed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (invoice_id) REFERENCES billing(id),
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 17. INSURANCE TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS insurance (
    id INT PRIMARY KEY AUTO_INCREMENT,
    patient_id INT NOT NULL,
    insurance_provider VARCHAR(150),
    policy_number VARCHAR(100) UNIQUE NOT NULL,
    policy_type VARCHAR(50),
    coverage_limit DECIMAL(12,2),
    annual_deductible DECIMAL(10,2),
    co_insurance INT,
    start_date DATE,
    expiry_date DATE,
    status ENUM('Active', 'Inactive', 'Expired') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 18. INSURANCE CLAIMS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS insurance_claims (
    id INT PRIMARY KEY AUTO_INCREMENT,
    claim_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    invoice_id INT NOT NULL,
    claimed_amount DECIMAL(10,2),
    status ENUM('Submitted', 'In Review', 'Approved', 'Rejected', 'Settled') DEFAULT 'Submitted',
    submitted_date DATE,
    approved_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (invoice_id) REFERENCES billing(id)
);

-- ============================================
-- 19. DOCUMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS documents (
    id INT PRIMARY KEY AUTO_INCREMENT,
    document_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    document_name VARCHAR(255),
    document_type VARCHAR(50),
    file_path VARCHAR(255),
    file_size INT,
    uploaded_date DATE,
    status ENUM('Active', 'Archived') DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 20. FEEDBACK TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS feedback (
    id INT PRIMARY KEY AUTO_INCREMENT,
    feedback_id VARCHAR(50) UNIQUE NOT NULL,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    appointment_id INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comments TEXT,
    submitted_date DATE,
    status ENUM('Published', 'Pending', 'Rejected') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(id)
);

-- ============================================
-- 21. LOGIN HISTORY TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS login_history (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    user_type ENUM('Patient', 'Doctor', 'Admin'),
    login_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    logout_time TIMESTAMP NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    status ENUM('Success', 'Failed') DEFAULT 'Success',
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- 22. AUDIT LOG TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    action VARCHAR(100),
    table_name VARCHAR(100),
    record_id INT,
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ============================================
-- CREATE INDEXES FOR BETTER PERFORMANCE
-- ============================================

-- User indexes
CREATE INDEX idx_patient_id ON users(patient_id);
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_status ON users(status);

-- Appointment indexes
CREATE INDEX idx_apt_patient ON appointments(patient_id);
CREATE INDEX idx_apt_doctor ON appointments(doctor_id);
CREATE INDEX idx_apt_date ON appointments(appointment_date);
CREATE INDEX idx_apt_status ON appointments(status);

-- Prescription indexes
CREATE INDEX idx_presc_patient ON prescriptions(patient_id);
CREATE INDEX idx_presc_doctor ON prescriptions(doctor_id);
CREATE INDEX idx_presc_status ON prescriptions(status);

-- Lab test indexes
CREATE INDEX idx_test_patient ON lab_tests(patient_id);
CREATE INDEX idx_test_status ON lab_tests(status);

-- Billing indexes
CREATE INDEX idx_billing_patient ON billing(patient_id);
CREATE INDEX idx_billing_status ON billing(status);

-- Payment indexes
CREATE INDEX idx_payment_patient ON payments(patient_id);
CREATE INDEX idx_payment_date ON payments(payment_date);

-- Insurance indexes
CREATE INDEX idx_insurance_patient ON insurance(patient_id);
CREATE INDEX idx_insurance_status ON insurance(status);

-- ============================================
-- SAMPLE DATA FOR TESTING
-- ============================================

-- Insert sample patient
INSERT INTO users (patient_id, first_name, last_name, email, password, phone, date_of_birth, gender, blood_group, marital_status, occupation, nationality, religion, status)
VALUES ('PAT-123456', 'John', 'Doe', 'john.doe@email.com', '$2y$10$abcd1234efgh5678ijkl', '+91 98765-43210', '1979-01-15', 'Male', 'O+', 'Married', 'Software Engineer', 'Indian', 'Hindu', 'Active');

-- Insert sample doctor
INSERT INTO doctors (doctor_id, first_name, last_name, email, password, phone, specialization, experience_years, qualification, status)
VALUES ('DOC-001', 'Sarah', 'Lee', 'sarah.lee@hospital.com', '$2y$10$abcd1234efgh5678ijkl', '+91 98765-00001', 'Cardiology', 10, 'MD, DM Cardiology', 'Active');

-- Insert sample department
INSERT INTO departments (department_name, description, head_doctor_id)
VALUES ('Cardiology', 'Heart and cardiovascular disease', 1);

-- Insert sample appointment
INSERT INTO appointments (appointment_id, patient_id, doctor_id, department_id, appointment_date, appointment_time, reason_for_visit, status)
VALUES ('APT-2024-001', 1, 1, 1, '2024-04-25', '10:00:00', 'Regular checkup', 'Confirmed');

-- Insert contact info
INSERT INTO contact_info (patient_id, street_address, city, state, postal_code, country, phone_primary, email_primary)
VALUES (1, '123 Main Street', 'New Delhi', 'Delhi', '110001', 'India', '+91 98765-43210', 'john.doe@email.com');

-- Insert emergency contact
INSERT INTO emergency_contacts (patient_id, contact_name, relationship, phone_primary, email)
VALUES (1, 'Jane Doe', 'Wife', '+91 98765-43211', 'jane.doe@email.com');

-- ============================================
-- END OF DATABASE SCHEMA
-- ============================================