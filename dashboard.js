// ============================================
// DASHBOARD SCREEN - FETCHES FROM DATABASE
// ============================================

function loadDashboard(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('dashboard').then(res => {
        if (!res.success) {
            contentElement.innerHTML = noDataHTML('Failed to load dashboard');
            return;
        }

        const d = res.data;
        const stats = d.stats;
        const apts = d.recentAppointments || [];
        const prescriptions = d.recentPrescriptions || [];
        const lastVisit = d.lastVisit;
        const vitals = d.vitals;

        contentElement.innerHTML = `
        <div class="grid grid-4">
            <div class="stat-box blue">
                <div class="stat-value">${stats.upcomingAppointments}</div>
                <div class="stat-label">Upcoming Appointments</div>
            </div>
            <div class="stat-box green">
                <div class="stat-value">${formatCurrency(stats.totalDue)}</div>
                <div class="stat-label">Total Due</div>
            </div>
            <div class="stat-box orange">
                <div class="stat-value">${stats.activePrescriptions}</div>
                <div class="stat-label">Active Prescriptions</div>
            </div>
            <div class="stat-box red">
                <div class="stat-value">${stats.pendingTests}</div>
                <div class="stat-label">Pending Tests</div>
            </div>
        </div>

        <div class="grid mt-20">
            <div class="card">
                <div class="card-title flex-between">
                    <span>📅 Upcoming Appointments</span>
                    <button class="btn-primary btn-small" onclick="showScreen('appointments')">View All</button>
                </div>
                ${apts.length === 0 ? noDataHTML('No upcoming appointments') : `
                <table>
                    <tr><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th></tr>
                    ${apts.map(apt => `
                    <tr>
                        <td>${apt.doctor || 'N/A'}</td>
                        <td>${formatDate(apt.appointment_date)}</td>
                        <td>${apt.appointment_time}</td>
                        <td>${getStatusBadge(apt.status)}</td>
                    </tr>`).join('')}
                </table>`}
            </div>

            <div class="card">
                <div class="card-title flex-between">
                    <span>💊 Recent Prescriptions</span>
                    <button class="btn-primary btn-small" onclick="showScreen('prescriptions')">View All</button>
                </div>
                ${prescriptions.length === 0 ? noDataHTML('No active prescriptions') : `
                <table>
                    <tr><th>Medicine</th><th>Dosage</th><th>Status</th></tr>
                    ${prescriptions.map(p => `
                    <tr>
                        <td>${p.medicine_name}</td>
                        <td>${p.dosage}</td>
                        <td>${getStatusBadge(p.status)}</td>
                    </tr>`).join('')}
                </table>`}
            </div>
        </div>

        <div class="grid mt-20">
            <div class="card">
                <div class="card-title">📊 Health Summary</div>
                <div class="info-group">
                    <div class="info-label">Last Visit</div>
                    <div class="info-value">${lastVisit ? formatDate(lastVisit.visit_date) + ' - ' + lastVisit.doctor : 'No visits yet'}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Blood Pressure</div>
                    <div class="info-value">${vitals ? vitals.blood_pressure + ' mmHg' : 'N/A'}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Weight</div>
                    <div class="info-value">${vitals ? vitals.weight + ' kg' : 'N/A'}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">BMI</div>
                    <div class="info-value">${vitals ? vitals.bmi : 'N/A'}</div>
                </div>
            </div>

            <div class="card">
                <div class="card-title">⚡ Quick Actions</div>
                <div class="btn-group" style="flex-direction: column; gap: 10px;">
                    <button class="btn-primary" onclick="showScreen('appointments')">📅 Schedule Appointment</button>
                    <button class="btn-primary" onclick="showScreen('medical')">📋 View Medical Records</button>
                    <button class="btn-primary" onclick="showScreen('labtest')">🔬 Request Lab Test</button>
                    <button class="btn-primary" onclick="showScreen('billing')">💰 View Billing</button>
                </div>
            </div>
        </div>`;
    });
}