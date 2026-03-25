// ============================================
// MEDICAL RECORDS SCREEN
// ============================================

function loadMedicalRecords(contentElement) {
    const html = `
        <div class="tabs">
            <button class="tab-button active" onclick="switchMedicalTab(event, 'visit-reports')">📝 Visit Reports</button>
            <button class="tab-button" onclick="switchMedicalTab(event, 'diagnosis')">🔍 Diagnosis</button>
            <button class="tab-button" onclick="switchMedicalTab(event, 'vital-signs')">💓 Vital Signs</button>
            <button class="tab-button" onclick="switchMedicalTab(event, 'imaging')">🖼️ Imaging</button>
        </div>

        <!-- Visit Reports -->
        <div id="visit-reports" class="tab-content active">
            <div class="card">
                <div class="card-title">📝 Visit Reports</div>
                <table>
                    <tr>
                        <th>Date</th>
                        <th>Doctor</th>
                        <th>Department</th>
                        <th>Findings</th>
                        <th>Action</th>
                    </tr>
                    ${MEDICAL_RECORDS_DATA.visits.map(visit => `
                        <tr>
                            <td>${formatDate(visit.date)}</td>
                            <td>${visit.doctor}</td>
                            <td>${visit.department}</td>
                            <td>${visit.findings}</td>
                            <td><button class="btn-primary btn-small">View</button></td>
                        </tr>
                    `).join('')}
                </table>
            </div>
        </div>

        <!-- Diagnosis -->
        <div id="diagnosis" class="tab-content hidden">
            <div class="card">
                <div class="card-title">🔍 Diagnosis Records</div>
                <table>
                    <tr>
                        <th>Date</th>
                        <th>Condition</th>
                        <th>Doctor</th>
                        <th>ICD Code</th>
                        <th>Status</th>
                    </tr>
                    ${PATIENT_DATA.medical.chronicConditions.map(cond => `
                        <tr>
                            <td>${formatDate(cond.startDate)}</td>
                            <td>${cond.name}</td>
                            <td>Dr. Sarah Lee</td>
                            <td>${cond.icdCode}</td>
                            <td>${getStatusBadge(cond.status)}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>
        </div>

        <!-- Vital Signs -->
        <div id="vital-signs" class="tab-content hidden">
            <div class="grid">
                ${MEDICAL_RECORDS_DATA.vitalSigns.map(vital => `
                    <div class="card">
                        <div class="card-title">${vital.type}</div>
                        <div class="info-group">
                            <div class="info-label">Latest Reading</div>
                            <div class="info-value">${vital.value} ${vital.unit}</div>
                            <div class="progress-bar" style="margin-top: 10px;">
                                <div class="progress-fill" style="width: 60%;"></div>
                            </div>
                        </div>
                        <div class="info-group">
                            <div class="info-label">Date</div>
                            <div class="info-value">${formatDate(vital.date)}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- Imaging -->
        <div id="imaging" class="tab-content hidden">
            <div class="card">
                <div class="card-title">🖼️ Imaging & Radiology Reports</div>
                <table>
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Report</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    <tr>
                        <td>Apr 15, 2024</td>
                        <td>Chest X-Ray</td>
                        <td>No abnormalities detected</td>
                        <td><span class="status-badge status-completed">Completed</span></td>
                        <td><button class="btn-primary btn-small">Download</button></td>
                    </tr>
                    <tr>
                        <td>Apr 5, 2024</td>
                        <td>ECG</td>
                        <td>Normal heart rhythm</td>
                        <td><span class="status-badge status-completed">Completed</span></td>
                        <td><button class="btn-primary btn-small">Download</button></td>
                    </tr>
                </table>
            </div>
        </div>
    `;

    contentElement.innerHTML = html;
}

function switchMedicalTab(event, tabName) {
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => tab.classList.add('hidden'));
    document.getElementById(tabName).classList.remove('hidden');

    const allButtons = document.querySelectorAll('.tab-button');
    allButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}