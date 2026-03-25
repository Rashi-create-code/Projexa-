// ============================================
// DASHBOARD SCREEN
// ============================================

function loadDashboard(contentElement) {
    const html = `
        <div class="grid grid-4">
            <div class="stat-box blue">
                <div class="stat-value">3</div>
                <div class="stat-label">Upcoming Appointments</div>
            </div>
            <div class="stat-box green">
                <div class="stat-value">$2,450</div>
                <div class="stat-label">Total Due</div>
            </div>
            <div class="stat-box orange">
                <div class="stat-value">5</div>
                <div class="stat-label">Active Prescriptions</div>
            </div>
            <div class="stat-box red">
                <div class="stat-value">2</div>
                <div class="stat-label">Pending Tests</div>
            </div>
        </div>

        <div class="grid mt-20">
            <div class="card">
                <div class="card-title flex-between">
                    <span>📅 Upcoming Appointments</span>
                    <button class="btn-primary btn-small" onclick="showScreen('appointments')">View All</button>
                </div>
                <table>
                    <tr>
                        <th>Doctor</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                    </tr>
                    ${APPOINTMENTS_DATA.slice(0, 3).map(apt => `
                        <tr>
                            <td>${apt.doctor}</td>
                            <td>${formatDate(apt.date)}</td>
                            <td>${apt.time}</td>
                            <td>${getStatusBadge(apt.status)}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>

            <div class="card">
                <div class="card-title flex-between">
                    <span>💊 Recent Prescriptions</span>
                    <button class="btn-primary btn-small" onclick="showScreen('prescriptions')">View All</button>
                </div>
                <table>
                    <tr>
                        <th>Medicine</th>
                        <th>Dosage</th>
                        <th>Status</th>
                    </tr>
                    ${PRESCRIPTIONS_DATA.slice(0, 3).map(presc => `
                        <tr>
                            <td>${presc.medicine}</td>
                            <td>${presc.dosage}</td>
                            <td>${getStatusBadge(presc.status)}</td>
                        </tr>
                    `).join('')}
                </table>
            </div>
        </div>

        <div class="grid mt-20">
            <div class="card">
                <div class="card-title">📊 Health Summary</div>
                <div class="info-group">
                    <div class="info-label">Last Visit</div>
                    <div class="info-value">April 18, 2024 - ${MEDICAL_RECORDS_DATA.visits[0].doctor}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Blood Pressure</div>
                    <div class="info-value">120/80 mmHg (Normal)</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Weight</div>
                    <div class="info-value">75 kg</div>
                </div>
                <div class="info-group">
                    <div class="info-label">BMI</div>
                    <div class="info-value">25.2 (Normal)</div>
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
        </div>

        <div class="card mt-20">
            <div class="card-title">📈 Recent Activity</div>
            <table>
                <tr>
                    <th>Date</th>
                    <th>Activity</th>
                    <th>Type</th>
                </tr>
                <tr>
                    <td>Apr 20, 2024</td>
                    <td>Invoice INV-2024-001 created</td>
                    <td><span class="badge badge-blue">Billing</span></td>
                </tr>
                <tr>
                    <td>Apr 18, 2024</td>
                    <td>Appointment with Dr. Sarah Lee</td>
                    <td><span class="badge badge-green">Appointment</span></td>
                </tr>
                <tr>
                    <td>Apr 15, 2024</td>
                    <td>Payment of $500 received</td>
                    <td><span class="badge badge-green">Payment</span></td>
                </tr>
                <tr>
                    <td>Apr 10, 2024</td>
                    <td>Lab test results uploaded</td>
                    <td><span class="badge badge-orange">Lab</span></td>
                </tr>
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}