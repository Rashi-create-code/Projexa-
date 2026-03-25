// ============================================
// PATIENT PROFILE SCREEN
// ============================================

function loadProfile(contentElement) {
    const patient = PATIENT_DATA.personal;
    
    const html = `
        <div class="card">
            <div class="profile-header">
                <img src="${patient.avatar}" alt="Patient" class="profile-avatar">
                <div class="profile-info">
                    <div class="profile-name">${patient.firstName} ${patient.lastName}</div>
                    <div class="profile-id">Patient ID: ${patient.patientId}</div>
                    <div class="profile-details">
                        <div class="profile-detail-item">
                            <div>
                                <div class="profile-detail-label">Gender</div>
                                <div class="profile-detail-value">${patient.gender}</div>
                            </div>
                        </div>
                        <div class="profile-detail-item">
                            <div>
                                <div class="profile-detail-label">Age</div>
                                <div class="profile-detail-value">${patient.age} years</div>
                            </div>
                        </div>
                        <div class="profile-detail-item">
                            <div>
                                <div class="profile-detail-label">Blood Group</div>
                                <div class="profile-detail-value">${patient.bloodGroup}</div>
                            </div>
                        </div>
                        <div class="profile-detail-item">
                            <div>
                                <div class="profile-detail-label">Marital Status</div>
                                <div class="profile-detail-value">${patient.maritalStatus}</div>
                            </div>
                        </div>
                    </div>
                    <div class="profile-actions">
                        <button class="btn-primary" onclick="openProfileEditModal()">✏️ Edit Profile</button>
                        <button class="btn-secondary" onclick="downloadPatientProfile()">⬇️ Download Profile</button>
                    </div>
                </div>
            </div>

            <hr>

            <!-- TABS -->
            <div class="tabs">
                <button class="tab-button active" onclick="switchProfileTab(event, 'personal-info')">👤 Personal Info</button>
                <button class="tab-button" onclick="switchProfileTab(event, 'contact-info')">📍 Contact Info</button>
                <button class="tab-button" onclick="switchProfileTab(event, 'medical-history')">🏥 Medical History</button>
                <button class="tab-button" onclick="switchProfileTab(event, 'emergency')">🚨 Emergency Contact</button>
            </div>

            <!-- PERSONAL INFORMATION TAB -->
            <div id="personal-info" class="tab-content active">
                <div class="card-title">👤 Personal Information</div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">First Name</div>
                        <div class="info-value">${patient.firstName}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Last Name</div>
                        <div class="info-value">${patient.lastName}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Email Address</div>
                        <div class="info-value highlight">${patient.email}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Phone Number</div>
                        <div class="info-value">${patient.phone}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Date of Birth</div>
                        <div class="info-value">${formatDate(patient.dob)}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Age</div>
                        <div class="info-value">${patient.age} years old</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Gender</div>
                        <div class="info-value">${patient.gender}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Blood Group</div>
                        <div class="info-value">${patient.bloodGroup}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Marital Status</div>
                        <div class="info-value">${patient.maritalStatus}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Occupation</div>
                        <div class="info-value">${patient.occupation}</div>
                    </div>
                </div>

                <div class="grid grid-full">
                    <div class="info-group">
                        <div class="info-label">Nationality</div>
                        <div class="info-value">${patient.nationality}</div>
                    </div>
                </div>
            </div>

            <!-- CONTACT INFORMATION TAB -->
            <div id="contact-info" class="tab-content hidden">
                <div class="card-title">📍 Contact Information</div>

                <div class="grid grid-full">
                    <div class="info-group">
                        <div class="info-label">Street Address</div>
                        <div class="info-value">${PATIENT_DATA.contact.street}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">City</div>
                        <div class="info-value">${PATIENT_DATA.contact.city}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">State/Province</div>
                        <div class="info-value">${PATIENT_DATA.contact.state}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Postal Code</div>
                        <div class="info-value">${PATIENT_DATA.contact.pincode}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Country</div>
                        <div class="info-value">${PATIENT_DATA.contact.country}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Email</div>
                        <div class="info-value highlight">${patient.email}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Phone (Primary)</div>
                        <div class="info-value">${patient.phone}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Phone (Secondary)</div>
                        <div class="info-value">${PATIENT_DATA.contact.secondaryPhone}</div>
                    </div>
                </div>
            </div>

            <!-- MEDICAL HISTORY TAB -->
            <div id="medical-history" class="tab-content hidden">
                <div class="card-title">🏥 Medical History</div>

                <!-- ALLERGIES -->
                <h3 style="color: #2d6fb7; margin: 20px 0 12px 0; font-size: 16px;">⚠️ Allergies</h3>
                <div class="grid grid-full mb-20">
                    ${PATIENT_DATA.medical.allergies.map(allergy => `
                        <div class="card" style="padding: 15px; background: #f9f9f9;">
                            <div class="flex-between">
                                <div>
                                    <div class="info-value">${allergy.name}</div>
                                    <div class="info-label" style="margin-top: 5px;">${allergy.type}</div>
                                </div>
                                <span class="badge badge-red">${allergy.severity}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- CHRONIC CONDITIONS -->
                <h3 style="color: #2d6fb7; margin: 20px 0 12px 0; font-size: 16px;">💊 Chronic Conditions</h3>
                <div class="grid grid-full mb-20">
                    ${PATIENT_DATA.medical.chronicConditions.map(condition => `
                        <div class="card" style="padding: 15px; background: #f9f9f9;">
                            <div class="flex-between">
                                <div>
                                    <div class="info-value">${condition.name}</div>
                                    <div class="info-label" style="margin-top: 5px;">ICD: ${condition.icdCode}</div>
                                </div>
                                <span class="badge badge-blue">${condition.status}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- PREVIOUS SURGERIES -->
                <h3 style="color: #2d6fb7; margin: 20px 0 12px 0; font-size: 16px;">🏥 Previous Surgeries</h3>
                <div class="grid grid-full mb-20">
                    ${PATIENT_DATA.medical.previousSurgeries.map(surgery => `
                        <div class="card" style="padding: 15px; background: #f9f9f9;">
                            <div class="flex-between">
                                <div>
                                    <div class="info-value">${surgery.name}</div>
                                    <div class="info-label" style="margin-top: 5px;">${formatDate(surgery.date)}</div>
                                </div>
                                <span class="badge badge-green">Completed</span>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- CURRENT MEDICATIONS -->
                <h3 style="color: #2d6fb7; margin: 20px 0 12px 0; font-size: 16px;">💊 Current Medications</h3>
                <table>
                    <tr>
                        <th>Medicine</th>
                        <th>Dosage</th>
                        <th>Frequency</th>
                        <th>Status</th>
                    </tr>
                    ${PATIENT_DATA.medical.currentMedications.map(med => `
                        <tr>
                            <td>${med.name}</td>
                            <td>${med.dosage}</td>
                            <td>${med.frequency}</td>
                            <td>${getStatusBadge(med.status)}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>

            <!-- EMERGENCY CONTACT TAB -->
            <div id="emergency" class="tab-content hidden">
                <div class="card-title">🚨 Emergency Contact Information</div>

                <div class="alert alert-info">
                    ℹ️ This information will be used to contact your family or emergency services in case of medical emergency.
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Contact Name</div>
                        <div class="info-value">${PATIENT_DATA.emergency.name}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Relationship</div>
                        <div class="info-value">${PATIENT_DATA.emergency.relationship}</div>
                    </div>
                </div>

                <div class="grid">
                    <div class="info-group">
                        <div class="info-label">Phone Number (Primary)</div>
                        <div class="info-value">${PATIENT_DATA.emergency.phone}</div>
                    </div>
                    <div class="info-group">
                        <div class="info-label">Phone Number (Secondary)</div>
                        <div class="info-value">${PATIENT_DATA.emergency.secondaryPhone}</div>
                    </div>
                </div>

                <div class="grid grid-full">
                    <div class="info-group">
                        <div class="info-label">Email Address</div>
                        <div class="info-value highlight">${PATIENT_DATA.emergency.email}</div>
                    </div>
                </div>

                <div class="grid grid-full">
                    <div class="info-group">
                        <div class="info-label">Residential Address</div>
                        <div class="info-value">${PATIENT_DATA.emergency.address}</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ACTION BUTTONS -->
        <div class="card">
            <div class="btn-group">
                <button class="btn-primary" onclick="openProfileEditModal()">✏️ Edit Full Profile</button>
                <button class="btn-secondary" onclick="downloadPatientProfile()">⬇️ Download as PDF</button>
                <button class="btn-secondary" onclick="printPatientProfile()">🖨️ Print Profile</button>
            </div>
        </div>
    `;

    contentElement.innerHTML = html;
}

// Profile Tab Switching
function switchProfileTab(event, tabName) {
    // Hide all tab contents
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => tab.classList.add('hidden'));

    // Show selected tab
    const selectedTab = document.getElementById(tabName);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }

    // Update active button
    const allButtons = document.querySelectorAll('.tab-button');
    allButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Edit Profile Modal
function openProfileEditModal() {
    alert('Edit profile functionality would open a modal with form fields.');
}

// Download Patient Profile
function downloadPatientProfile() {
    const profileData = {
        personal: PATIENT_DATA.personal,
        contact: PATIENT_DATA.contact,
        emergency: PATIENT_DATA.emergency,
        downloadDate: new Date().toLocaleDateString(),
        hospital: CONFIG.HOSPITAL_NAME
    };

    downloadJSON(profileData, `patient_profile_${PATIENT_DATA.personal.patientId}.json`);
    showSuccessAlert('Profile downloaded successfully!');
}

// Print Patient Profile
function printPatientProfile() {
    window.print();
}