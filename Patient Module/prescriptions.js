// ============================================
// PRESCRIPTIONS SCREEN - FETCHES FROM DATABASE
// ============================================

function loadPrescriptions(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('prescriptions').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load prescriptions'); return; }

        const prescriptions = res.data || [];
        const active = prescriptions.filter(p => p.status === 'Active');
        const past = prescriptions.filter(p => p.status !== 'Active');

        contentElement.innerHTML = `
        <div class="alert alert-info">
            ℹ️ Keep track of your current medications and refill requests.
        </div>

        <div class="card">
            <div class="card-title">💊 Active Prescriptions</div>
            ${active.length === 0 ? noDataHTML('No active prescriptions') : `
            <table>
                <tr><th>Medicine</th><th>Dosage</th><th>Frequency</th><th>Duration</th><th>Prescribed By</th><th>Start Date</th><th>Action</th></tr>
                ${active.map(p => `
                <tr>
                    <td>${p.medicine_name}</td>
                    <td>${p.dosage}</td>
                    <td>${p.frequency}</td>
                    <td>${p.duration}</td>
                    <td>${p.doctor_name || 'N/A'}</td>
                    <td>${formatDate(p.start_date)}</td>
                    <td>
                        <button class="btn-primary btn-small">View</button>
                        <button class="btn-secondary btn-small">Refill</button>
                    </td>
                </tr>`).join('')}
            </table>`}
        </div>

        <div class="card mt-20">
            <div class="card-title">📋 Past Prescriptions</div>
            ${past.length === 0 ? noDataHTML('No past prescriptions') : `
            <table>
                <tr><th>Medicine</th><th>Dosage</th><th>Prescribed By</th><th>Date</th><th>Status</th></tr>
                ${past.map(p => `
                <tr>
                    <td>${p.medicine_name}</td>
                    <td>${p.dosage}</td>
                    <td>${p.doctor_name || 'N/A'}</td>
                    <td>${formatDate(p.start_date)}</td>
                    <td>${getStatusBadge(p.status)}</td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}