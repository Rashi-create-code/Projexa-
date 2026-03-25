// ============================================
// PRESCRIPTIONS SCREEN
// ============================================

function loadPrescriptions(contentElement) {
    const html = `
        <div class="alert alert-info">
            ℹ️ Keep track of your current medications and refill requests. Show your prescription to any pharmacy for filling.
        </div>

        <div class="card">
            <div class="card-title">💊 Active Prescriptions</div>
            <table>
                <tr>
                    <th>Medicine</th>
                    <th>Dosage</th>
                    <th>Frequency</th>
                    <th>Duration</th>
                    <th>Prescribed By</th>
                    <th>Date</th>
                    <th>Action</th>
                </tr>
                ${PRESCRIPTIONS_DATA.filter(p => p.status === 'Active').map(presc => `
                    <tr>
                        <td>${presc.medicine}</td>
                        <td>${presc.dosage}</td>
                        <td>${presc.frequency}</td>
                        <td>${presc.duration}</td>
                        <td>${presc.prescribedBy}</td>
                        <td>${formatDate(presc.startDate)}</td>
                        <td>
                            <button class="btn-primary btn-small">View</button>
                            <button class="btn-secondary btn-small">Refill</button>
                        </td>
                    </tr>
                `).join('')}
            </table>
        </div>

        <div class="card mt-20">
            <div class="card-title">📋 Past Prescriptions</div>
            <table>
                <tr>
                    <th>Medicine</th>
                    <th>Dosage</th>
                    <th>Prescribed By</th>
                    <th>Date</th>
                    <th>Status</th>
                </tr>
                <tr>
                    <td>Cough Syrup</td>
                    <td>10ml thrice</td>
                    <td>Dr. Sarah Lee</td>
                    <td>Mar 20, 2024</td>
                    <td><span class="status-badge status-completed">Completed</span></td>
                </tr>
                <tr>
                    <td>Antibiotics</td>
                    <td>500mg twice</td>
                    <td>Dr. James Wilson</td>
                    <td>Mar 10, 2024</td>
                    <td><span class="status-badge status-completed">Completed</span></td>
                </tr>
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}