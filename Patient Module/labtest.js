// ============================================
// LAB TESTS SCREEN - FETCHES FROM DATABASE
// ============================================

function loadLabTests(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('labtests').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load lab tests'); return; }

        const tests = res.data || [];
        const pending = tests.filter(t => t.status === 'Pending' || t.status === 'In Progress');
        const completed = tests.filter(t => t.status === 'Completed');

        contentElement.innerHTML = `
        <div class="card">
            <div class="card-title">🔬 Request New Lab Test</div>
            <div class="grid">
                <div class="form-group">
                    <label>Test Type</label>
                    <select id="labTestName">
                        <option value="Blood Test - Complete Blood Count">Blood Test - Complete Blood Count</option>
                        <option value="Blood Test - Lipid Profile">Blood Test - Lipid Profile</option>
                        <option value="Thyroid Test - TSH">Thyroid Test - TSH</option>
                        <option value="Liver Function Test">Liver Function Test</option>
                        <option value="Kidney Function Test">Kidney Function Test</option>
                        <option value="Glucose Test">Glucose Test</option>
                        <option value="COVID-19 Test">COVID-19 Test</option>
                        <option value="Urine Analysis">Urine Analysis</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Preferred Date</label>
                    <input type="date" id="labTestDate" min="${new Date().toISOString().split('T')[0]}">
                </div>
            </div>
            <div class="form-group">
                <label>Special Instructions</label>
                <textarea id="labTestInstructions" placeholder="E.g., Fasting required, Avoid certain foods, etc."></textarea>
            </div>
            <div class="btn-group">
                <button class="btn-success" onclick="requestLabTest()">✅ Request Test</button>
                <button class="btn-secondary" onclick="loadLabTests(document.getElementById('labtestContent'))">🔄 Refresh</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">⏳ Pending Tests</div>
            ${pending.length === 0 ? noDataHTML('No pending tests') : `
            <table>
                <tr><th>Test Name</th><th>Requested Date</th><th>Scheduled Date</th><th>Status</th><th>Action</th></tr>
                ${pending.map(t => `
                <tr>
                    <td>${t.test_name}</td>
                    <td>${formatDate(t.requested_date)}</td>
                    <td>${formatDate(t.scheduled_date)}</td>
                    <td>${getStatusBadge(t.status)}</td>
                    <td><button class="btn-danger btn-small">Cancel</button></td>
                </tr>`).join('')}
            </table>`}
        </div>

        <div class="card mt-20">
            <div class="card-title">✅ Completed Tests</div>
            ${completed.length === 0 ? noDataHTML('No completed tests') : `
            <table>
                <tr><th>Test Name</th><th>Completed Date</th><th>Results</th><th>Status</th><th>Action</th></tr>
                ${completed.map(t => `
                <tr>
                    <td>${t.test_name}</td>
                    <td>${formatDate(t.completed_date)}</td>
                    <td>${t.results || 'Available'}</td>
                    <td>${getStatusBadge(t.status)}</td>
                    <td><button class="btn-primary btn-small">View Report</button></td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}

function requestLabTest() {
    const testName = document.getElementById('labTestName')?.value;
    const scheduledDate = document.getElementById('labTestDate')?.value;
    const instructions = document.getElementById('labTestInstructions')?.value;

    if (!testName) { showErrorAlert('Please select a test type'); return; }

    apiFetch('request-labtest', 'POST', {
        test_name: testName,
        scheduled_date: scheduledDate,
        instructions: instructions
    }).then(res => {
        if (res.success) {
            showSuccessAlert('Lab test requested successfully!');
            loadLabTests(document.getElementById('labtestContent'));
        } else {
            showErrorAlert(res.message || 'Failed to request lab test');
        }
    });
}