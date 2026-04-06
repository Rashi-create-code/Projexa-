// ============================================
// PATIENT PROFILE SCREEN - FETCHES FROM DATABASE
// ============================================

function loadProfile(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('profile').then(res => {
        if (!res.success) {
            contentElement.innerHTML = noDataHTML('Failed to load profile');
            return;
        }

        const p = res.data.personal || {};
        const allergies = res.data.allergies || [];
        const conditions = res.data.chronicConditions || [];
        const surgeries = res.data.previousSurgeries || [];
        const medications = res.data.currentMedications || [];
        const avatar = p.avatar_url || 'https://i.pravatar.cc/150?img=1';
        const age = p.date_of_birth ? calculateAge(p.date_of_birth) : 'N/A';

        contentElement.innerHTML = `
        <div class="card">
            <div class="profile-header" style="display:flex; gap:20px; align-items:center; margin-bottom:20px;">
                <img src="${avatar}" alt="Patient" style="width:100px;height:100px;border-radius:50%;object-fit:cover;">
                <div>
                    <div style="font-size:22px;font-weight:700;color:#2d6fb7;">${p.first_name || ''} ${p.last_name || ''}</div>
                    <div style="color:#999; margin:5px 0;">Patient ID: ${p.patient_id || 'N/A'}</div>
                    <div style="display:flex;gap:20px;margin-top:10px;">
                        <div><div style="font-size:11px;color:#999;">Gender</div><div style="font-weight:600;">${p.gender || 'N/A'}</div></div>
                        <div><div style="font-size:11px;color:#999;">Age</div><div style="font-weight:600;">${age} yrs</div></div>
                        <div><div style="font-size:11px;color:#999;">Blood Group</div><div style="font-weight:600;">${p.blood_group || 'N/A'}</div></div>
                        <div><div style="font-size:11px;color:#999;">Marital Status</div><div style="font-weight:600;">${p.marital_status || 'N/A'}</div></div>
                    </div>
                </div>
            </div>
            <hr>

            <div class="tabs">
                <button class="tab-button active" onclick="switchProfileTab(event, 'personal-info')">👤 Personal Info</button>
                <button class="tab-button" onclick="switchProfileTab(event, 'contact-info')">📍 Contact Info</button>
                <button class="tab-button" onclick="switchProfileTab(event, 'medical-history')">🏥 Medical History</button>
                <button class="tab-button" onclick="switchProfileTab(event, 'emergency')">🚨 Emergency Contact</button>
            </div>

            <!-- PERSONAL INFO -->
            <div id="personal-info" class="tab-content active">
                <div class="grid">
                    <div class="info-group"><div class="info-label">First Name</div><div class="info-value">${p.first_name || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Last Name</div><div class="info-value">${p.last_name || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Email</div><div class="info-value highlight">${p.email || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Phone</div><div class="info-value">${p.phone || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Date of Birth</div><div class="info-value">${formatDate(p.date_of_birth)}</div></div>
                    <div class="info-group"><div class="info-label">Age</div><div class="info-value">${age} years old</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Gender</div><div class="info-value">${p.gender || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Blood Group</div><div class="info-value">${p.blood_group || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Marital Status</div><div class="info-value">${p.marital_status || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Occupation</div><div class="info-value">${p.occupation || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Nationality</div><div class="info-value">${p.nationality || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Religion</div><div class="info-value">${p.religion || 'N/A'}</div></div>
                </div>
            </div>

            <!-- CONTACT INFO -->
            <div id="contact-info" class="tab-content hidden">
                <div class="grid">
                    <div class="info-group"><div class="info-label">Street Address</div><div class="info-value">${p.street_address || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">City</div><div class="info-value">${p.city || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">State</div><div class="info-value">${p.state || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Postal Code</div><div class="info-value">${p.postal_code || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Country</div><div class="info-value">${p.country || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Secondary Phone</div><div class="info-value">${p.phone_secondary || 'N/A'}</div></div>
                </div>
            </div>

            <!-- MEDICAL HISTORY -->
            <div id="medical-history" class="tab-content hidden">
                <h3 style="color:#2d6fb7;margin:20px 0 12px;font-size:16px;">⚠️ Allergies</h3>
                ${allergies.length === 0 ? '<p style="color:#999;">No allergies recorded</p>' : `
                <div class="grid">${allergies.map(a => `
                    <div class="card" style="padding:15px;background:#f9f9f9;">
                        <div class="flex-between">
                            <div><div class="info-value">${a.allergy_name}</div><div class="info-label">${a.allergy_type || ''}</div></div>
                            <span class="badge badge-red">${a.severity}</span>
                        </div>
                    </div>`).join('')}
                </div>`}

                <h3 style="color:#2d6fb7;margin:20px 0 12px;font-size:16px;">💊 Chronic Conditions</h3>
                ${conditions.length === 0 ? '<p style="color:#999;">No chronic conditions recorded</p>' : `
                <div class="grid">${conditions.map(c => `
                    <div class="card" style="padding:15px;background:#f9f9f9;">
                        <div class="flex-between">
                            <div><div class="info-value">${c.condition_name}</div><div class="info-label">ICD: ${c.icd_code || 'N/A'}</div></div>
                            <span class="badge badge-blue">${c.status}</span>
                        </div>
                    </div>`).join('')}
                </div>`}

                <h3 style="color:#2d6fb7;margin:20px 0 12px;font-size:16px;">🏥 Previous Surgeries</h3>
                ${surgeries.length === 0 ? '<p style="color:#999;">No surgeries recorded</p>' : `
                <div class="grid">${surgeries.map(s => `
                    <div class="card" style="padding:15px;background:#f9f9f9;">
                        <div class="flex-between">
                            <div><div class="info-value">${s.surgery_name}</div><div class="info-label">${formatDate(s.surgery_date)}</div></div>
                            <span class="badge badge-green">Completed</span>
                        </div>
                    </div>`).join('')}
                </div>`}

                <h3 style="color:#2d6fb7;margin:20px 0 12px;font-size:16px;">💊 Current Medications</h3>
                ${medications.length === 0 ? '<p style="color:#999;">No active medications</p>' : `
                <table>
                    <tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Status</th></tr>
                    ${medications.map(m => `
                    <tr>
                        <td>${m.medication_name}</td>
                        <td>${m.dosage}</td>
                        <td>${m.frequency}</td>
                        <td>${getStatusBadge(m.status)}</td>
                    </tr>`).join('')}
                </table>`}
            </div>

            <!-- EMERGENCY CONTACT -->
            <div id="emergency" class="tab-content hidden">
                <div class="alert alert-info">ℹ️ Emergency contact information for medical emergencies.</div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Contact Name</div><div class="info-value">${p.emergency_name || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Relationship</div><div class="info-value">${p.emergency_relationship || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Phone (Primary)</div><div class="info-value">${p.emergency_phone || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Phone (Secondary)</div><div class="info-value">${p.emergency_phone2 || 'N/A'}</div></div>
                </div>
                <div class="grid">
                    <div class="info-group"><div class="info-label">Email</div><div class="info-value highlight">${p.emergency_email || 'N/A'}</div></div>
                    <div class="info-group"><div class="info-label">Address</div><div class="info-value">${p.emergency_address || 'N/A'}</div></div>
                </div>
            </div>
        </div>`;
    });
}

function switchProfileTab(event, tabName) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    const tab = document.getElementById(tabName);
    if (tab) tab.classList.remove('hidden');
    document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}