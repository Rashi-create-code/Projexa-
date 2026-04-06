// ============================================
// PATIENT MODULE - SAMPLE DATA
// ============================================

const PATIENT_DATA = {
    personal: {
        firstName: 'John',
        lastName: 'Doe',
        patientId: 'PAT-123456',
        email: 'john.doe@email.com',
        phone: '+91 98765-43210',
        dob: '1979-01-15',
        age: 45,
        gender: 'Male',
        bloodGroup: 'O+',
        maritalStatus: 'Married',
        occupation: 'Software Engineer',
        nationality: 'Indian',
        religion: 'Hindu',
        avatar: 'https://i.pravatar.cc/150?img=1'
    },
    contact: {
        street: '123 Main Street',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110001',
        country: 'India',
        secondaryPhone: '+91 98765-43211',
        fax: 'Not provided'
    },
    emergency: {
        name: 'Jane Doe',
        relationship: 'Wife',
        phone: '+91 98765-43211',
        secondaryPhone: '+91 98765-43212',
        email: 'jane.doe@email.com',
        address: '123 Main Street, New Delhi, Delhi 110001'
    },
    medical: {
        allergies: [
            {
                id: 'ALG-001',
                name: 'Penicillin',
                type: 'Antibiotic',
                severity: 'Severe',
                reaction: 'Severe reaction'
            },
            {
                id: 'ALG-002',
                name: 'Shellfish',
                type: 'Food',
                severity: 'Moderate',
                reaction: 'Moderate reaction'
            }
        ],
        chronicConditions: [
            {
                id: 'CHR-001',
                name: 'Hypertension',
                description: 'High blood pressure',
                icdCode: 'I10',
                status: 'Active',
                startDate: '2020-03-15'
            },
            {
                id: 'CHR-002',
                name: 'Diabetes Type 2',
                description: 'Blood sugar disorder',
                icdCode: 'E11.9',
                status: 'Active',
                startDate: '2018-06-20'
            }
        ],
        previousSurgeries: [
            {
                id: 'SRG-001',
                name: 'Appendectomy',
                description: 'Appendix removal',
                date: '2005-06-15',
                hospital: 'City Hospital',
                surgeon: 'Dr. Smith'
            },
            {
                id: 'SRG-002',
                name: 'Cataract Surgery',
                description: 'Left eye cataract removal',
                date: '2018-10-20',
                hospital: 'Eye Care Center',
                surgeon: 'Dr. Johnson'
            }
        ],
        currentMedications: [
            {
                id: 'MED-001',
                name: 'Aspirin',
                dosage: '500mg',
                frequency: 'Once daily',
                duration: 'Ongoing',
                prescribedBy: 'Dr. Sarah Lee',
                status: 'Active'
            },
            {
                id: 'MED-002',
                name: 'Lisinopril',
                dosage: '10mg',
                frequency: 'Twice daily',
                duration: 'Ongoing',
                prescribedBy: 'Dr. Maria Garcia',
                status: 'Active'
            }
        ]
    }
};

const APPOINTMENTS_DATA = [
    {
        id: 'APT-2024-001',
        doctor: 'Dr. Sarah Lee',
        department: 'Cardiology',
        date: '2024-04-25',
        time: '10:00 AM',
        status: 'Confirmed',
        type: 'Consultation',
        reason: 'Regular checkup'
    },
    {
        id: 'APT-2024-002',
        doctor: 'Dr. James Wilson',
        department: 'Cardiology',
        date: '2024-04-28',
        time: '02:30 PM',
        status: 'Pending',
        type: 'Follow-up',
        reason: 'Review test results'
    },
    {
        id: 'APT-2024-003',
        doctor: 'Dr. Maria Garcia',
        department: 'General Medicine',
        date: '2024-05-05',
        time: '09:00 AM',
        status: 'Completed',
        type: 'Consultation',
        reason: 'General checkup'
    }
];

const PRESCRIPTIONS_DATA = [
    {
        id: 'PRE-001',
        medicine: 'Aspirin',
        dosage: '500mg',
        frequency: 'Once daily',
        duration: '30 days',
        startDate: '2024-04-18',
        endDate: '2024-05-18',
        prescribedBy: 'Dr. Sarah Lee',
        instructions: 'Take with food',
        status: 'Active'
    },
    {
        id: 'PRE-002',
        medicine: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Twice daily',
        duration: '90 days',
        startDate: '2024-04-10',
        endDate: '2024-07-10',
        prescribedBy: 'Dr. Maria Garcia',
        instructions: 'Take in morning and evening',
        status: 'Active'
    },
    {
        id: 'PRE-003',
        medicine: 'Metformin',
        dosage: '1000mg',
        frequency: 'Twice daily',
        duration: '60 days',
        startDate: '2024-04-10',
        endDate: '2024-06-10',
        prescribedBy: 'Dr. Maria Garcia',
        instructions: 'Take with meals',
        status: 'Active'
    }
];

const LAB_TESTS_DATA = [
    {
        id: 'LAB-2024-001',
        name: 'Blood Test - Complete Blood Count',
        requestedDate: '2024-04-20',
        scheduledDate: '2024-04-22',
        status: 'Pending',
        testType: 'Hematology'
    },
    {
        id: 'LAB-2024-002',
        name: 'Thyroid Test - TSH',
        requestedDate: '2024-04-20',
        scheduledDate: '2024-04-22',
        status: 'Pending',
        testType: 'Endocrinology'
    },
    {
        id: 'LAB-2024-003',
        name: 'Blood Test - Lipid Profile',
        requestedDate: '2024-04-10',
        completedDate: '2024-04-12',
        status: 'Completed',
        testType: 'Biochemistry',
        results: {
            hemoglobin: '13.5 g/dL',
            whiteBloodCells: '7.2 × 10^9/L',
            platelets: '250 × 10^9/L'
        }
    }
];

const BILLING_DATA = {
    summary: {
        totalDue: 2450,
        totalPaid: 8920,
        outstandingBalance: 2450,
        pendingInvoices: 3,
        lastPaymentDate: '2024-04-15',
        lastPaymentAmount: 500
    },
    invoices: [
        {
            id: 'INV-2024-001',
            date: '2024-04-20',
            description: 'Cardiology Consultation',
            amount: 500,
            dueDate: '2024-05-05',
            status: 'Pending',
            breakdown: [
                { item: 'Consultation Fee', amount: 300 },
                { item: 'ECG Test', amount: 200 }
            ]
        },
        {
            id: 'INV-2024-002',
            date: '2024-04-18',
            description: 'Lab Tests',
            amount: 350,
            dueDate: '2024-05-03',
            status: 'Pending',
            breakdown: [
                { item: 'Blood Test', amount: 200 },
                { item: 'Sample Handling', amount: 150 }
            ]
        },
        {
            id: 'INV-2024-003',
            date: '2024-04-10',
            description: 'General Checkup + Medicines',
            amount: 1600,
            dueDate: '2024-04-25',
            status: 'Pending',
            breakdown: [
                { item: 'Consultation', amount: 300 },
                { item: 'Medicines', amount: 1300 }
            ]
        }
    ],
    paymentHistory: [
        {
            date: '2024-04-15',
            invoice: 'INV-2024-0001',
            amount: 500,
            method: 'Credit Card',
            status: 'Completed',
            transactionId: 'TXN-2024-001'
        },
        {
            date: '2024-04-05',
            invoice: 'INV-2024-0002',
            amount: 1200,
            method: 'Bank Transfer',
            status: 'Completed',
            transactionId: 'TXN-2024-002'
        }
    ]
};

const INSURANCE_DATA = {
    policy: {
        provider: 'HealthCare Insurance Ltd.',
        policyNumber: 'HCP-987654321',
        policyType: 'Family Comprehensive',
        coverageLimit: 500000,
        annualDeductible: 1000,
        coInsurance: 20,
        startDate: '2024-01-01',
        expiryDate: '2024-12-31',
        status: 'Active'
    },
    coverage: {
        totalLimit: 500000,
        totalUsed: 15450,
        remaining: 484550,
        percentageUsed: 31
    },
    claims: [
        {
            id: 'CLM-2024-001',
            submittedDate: '2024-04-18',
            claimedAmount: 500,
            invoiceId: 'INV-2024-001',
            status: 'In Process',
            stages: {
                submitted: true,
                inReview: true,
                approved: false,
                settled: false
            }
        },
        {
            id: 'CLM-2024-002',
            submittedDate: '2024-04-10',
            claimedAmount: 1200,
            invoiceId: 'INV-2024-002',
            status: 'Approved',
            stages: {
                submitted: true,
                inReview: true,
                approved: true,
                settled: false
            }
        }
    ]
};

const DOCUMENTS_DATA = [
    {
        id: 'DOC-2024-001',
        fileName: 'blood_test_report.pdf',
        documentType: 'lab_report',
        uploadedDate: '2024-04-20',
        fileSize: 2.3,
        status: 'Active',
        url: '#'
    },
    {
        id: 'DOC-2024-002',
        fileName: 'cardiology_report.pdf',
        documentType: 'medical_report',
        uploadedDate: '2024-04-15',
        fileSize: 1.8,
        status: 'Active',
        url: '#'
    },
    {
        id: 'DOC-2024-003',
        fileName: 'chest_xray.pdf',
        documentType: 'xray',
        uploadedDate: '2024-04-10',
        fileSize: 5.2,
        status: 'Active',
        url: '#'
    }
];

const FEEDBACK_DATA = [
    {
        id: 'FBK-2024-001',
        doctorId: 'DOC-001',
        doctorName: 'Dr. Sarah Lee',
        appointmentDate: '2024-04-18',
        rating: 5,
        comments: 'Excellent consultation. Very professional and friendly.',
        submittedDate: '2024-04-18',
        status: 'Published'
    },
    {
        id: 'FBK-2024-002',
        doctorId: 'DOC-002',
        doctorName: 'Dr. Maria Garcia',
        appointmentDate: '2024-04-10',
        rating: 4,
        comments: 'Good service. Waited a bit longer than expected.',
        submittedDate: '2024-04-10',
        status: 'Published'
    }
];

const DOCTORS_DATA = [
    {
        id: 'DOC-001',
        name: 'Dr. Sarah Lee',
        specialization: 'Cardiologist',
        experience: '10+ years',
        qualification: 'MD, DM Cardiology',
        avatar: 'https://i.pravatar.cc/150?img=2',
        rating: 4.8,
        department: 'Cardiology'
    },
    {
        id: 'DOC-002',
        name: 'Dr. James Wilson',
        specialization: 'Cardiologist',
        experience: '8+ years',
        qualification: 'MD Cardiology',
        avatar: 'https://i.pravatar.cc/150?img=3',
        rating: 4.6,
        department: 'Cardiology'
    },
    {
        id: 'DOC-003',
        name: 'Dr. Maria Garcia',
        specialization: 'General Physician',
        experience: '12+ years',
        qualification: 'MD General Medicine',
        avatar: 'https://i.pravatar.cc/150?img=4',
        rating: 4.9,
        department: 'General Medicine'
    }
];

const DEPARTMENTS_DATA = [
    { id: 'DEPT-001', name: 'Cardiology', description: 'Heart and cardiovascular disease' },
    { id: 'DEPT-002', name: 'Orthopedics', description: 'Bone and joint disorders' },
    { id: 'DEPT-003', name: 'Neurology', description: 'Nervous system and brain disorders' },
    { id: 'DEPT-004', name: 'Dermatology', description: 'Skin disorders' },
    { id: 'DEPT-005', name: 'General Medicine', description: 'General health and medical care' }
];

const MEDICAL_RECORDS_DATA = {
    visits: [
        {
            id: 'VIS-001',
            date: '2024-04-18',
            doctor: 'Dr. Sarah Lee',
            department: 'Cardiology',
            findings: 'Heart rhythm normal, no abnormalities',
            diagnosis: 'Hypertension - Controlled',
            nextFollowUp: '2024-05-18'
        },
        {
            id: 'VIS-002',
            date: '2024-04-10',
            doctor: 'Dr. Maria Garcia',
            department: 'General Medicine',
            findings: 'Routine checkup - All normal',
            diagnosis: 'Healthy',
            nextFollowUp: '2024-07-10'
        }
    ],
    vitalSigns: [
        { id: 'VS-001', type: 'Blood Pressure', value: '120/80', unit: 'mmHg', date: '2024-04-18' },
        { id: 'VS-002', type: 'Weight', value: '75', unit: 'kg', date: '2024-04-18' },
        { id: 'VS-003', type: 'Height', value: '175', unit: 'cm', date: '2024-04-18' },
        { id: 'VS-004', type: 'Heart Rate', value: '72', unit: 'bpm', date: '2024-04-18' }
    ]
};