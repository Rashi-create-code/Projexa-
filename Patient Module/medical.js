// ============================================
// MEDICAL RECORDS SCREEN - FETCHES FROM DATABASE
// ============================================

function loadMedicalRecords(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('medical').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load medical records'); return; }

        const visits = res.data.visits || [];
        const vitals = res.data.vitalSigns || [];
        const conditions = res.data.conditions || [];

        contentElement.innerHTML = `
        <div class="tabs">
            <button class="tab-button active" onclick="switchMedicalTab(event, 'visit-reports')">📝 Visit Reports</button>
            <button class="tab-button" onclick="switchMedicalTab(event, 'diagnosis')">🔍 Diagnosis</button>
            <button class="tab-button" onclick="switchMedicalTab(event, 'vital-signs')">💓 Vital Signs</button>
        </div>

        <div id="visit-reports" class="tab-content active">
            <div class="card">
                <div class="card-title">📝 Visit Reports</div>
                ${visits.length === 0 ? noDataHTML('No visit records found') : `
                <table>
                    <tr><th>Date</th><th>Doctor</th><th>Department</th><th>Findings</th><th>Action</th></tr>
                    ${visits.map(v => `
                    <tr>
                        <td>${formatDate(v.visit_date)}</td>
                        <td>${v.doctor || 'N/A'}</td>
                        <td>${v.department || 'N/A'}</td>
                        <td>${v.findings || 'N/A'}</td>
                        <td><button class="btn-primary btn-small">View</button></td>
                    </tr>`).join('')}
                </table>`}
            </div>
        </div>

        <div id="diagnosis" class="tab-content hidden">
            <div class="card">
                <div class="card-title">🔍 Diagnosis Records</div>
                ${conditions.length === 0 ? noDataHTML('No diagnosis records') : `
                <table>
                    <tr><th>Condition</th><th>ICD Code</th><th>Start Date</th><th>Status</th></tr>
                    ${conditions.map(c => `
                    <tr>
                        <td>${c.condition_name}</td>
                        <td>${c.icd_code || 'N/A'}</td>
                        <td>${formatDate(c.start_date)}</td>
                        <td>${getStatusBadge(c.status)}</td>
                    </tr>`).join('')}
                </table>`}
            </div>
        </div>

        <div id="vital-signs" class="tab-content hidden">
            ${vitals.length === 0 ? noDataHTML('No vital signs recorded') : `
            <div class="grid">
                ${vitals.map(v => `
                <div class="card">
                    <div class="card-title">📅 ${formatDate(v.recorded_date)}</div>
                    <div class="grid">
                        ${v.blood_pressure ? `<div class="info-group"><div class="info-label">Blood Pressure</div><div class="info-value">${v.blood_pressure} mmHg</div></div>` : ''}
                        ${v.heart_rate ? `<div class="info-group"><div class="info-label">Heart Rate</div><div class="info-value">${v.heart_rate} bpm</div></div>` : ''}
                        ${v.weight ? `<div class="info-group"><div class="info-label">Weight</div><div class="info-value">${v.weight} kg</div></div>` : ''}
                        ${v.height ? `<div class="info-group"><div class="info-label">Height</div><div class="info-value">${v.height} cm</div></div>` : ''}
                        ${v.bmi ? `<div class="info-group"><div class="info-label">BMI</div><div class="info-value">${v.bmi}</div></div>` : ''}
                        ${v.temperature ? `<div class="info-group"><div class="info-label">Temperature</div><div class="info-value">${v.temperature} °C</div></div>` : ''}
                    </div>
                </div>`).join('')}
            </div>`}
        </div>`;
    });
}

function switchMedicalTab(event, tabName) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.add('hidden'));
    const tab = document.getElementById(tabName);
    if (tab) tab.classList.remove('hidden');
    document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
}