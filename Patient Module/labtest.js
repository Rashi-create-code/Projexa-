// ============================================
// LAB TESTS SCREEN
// ============================================

function loadLabTests(contentElement) {
    const html = `
        <div class="card">
            <div class="card-title">🔬 Request New Lab Test</div>
            <div class="grid">
                <div class="form-group">
                    <label>Test Type</label>
                    <select>
                        <option>Blood Test - Complete Blood Count</option>
                        <option>Blood Test - Lipid Profile</option>
                        <option>Thyroid Test - TSH</option>
                        <option>Liver Function Test</option>
                        <option>Kidney Function Test</option>
                        <option>Glucose Test</option>
                        <option>COVID-19 Test</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Preferred Date</label>
                    <input type="date">
                </div>
            </div>
            <div class="form-group">
                <label>Special Instructions</label>
                <textarea placeholder="E.g., Fasting required, Avoid certain foods, etc."></textarea>
            </div>
            <div class="btn-group">
                <button class="btn-success" onclick="requestLabTest()">✅ Request Test</button>
                <button class="btn-secondary">Cancel</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">⏳ Pending Tests</div>
            <table>
                <tr>
                    <th>Test Name</th>
                    <th>Requested Date</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
                ${LAB_TESTS_DATA.filter(t => t.status === 'Pending').map(test => `
                    <tr>
                        <td>${test.name}</td>
                        <td>${formatDate(test.requestedDate)}</td>
                        <td><span class="status-badge status-pending">Pending</span></td>
                        <td><button class="btn-secondary btn-small">Cancel</button></td>
                    </tr>
                `).join('')}
            </table>
        </div>

        <div class="card mt-20">
            <div class="card-title">✅ Completed Tests</div>
            <table>
                <tr>
                    <th>Test Name</th>
                    <th>Date</th>
                    <th>Results</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
                ${LAB_TESTS_DATA.filter(t => t.status === 'Completed').map(test => `
                    <tr>
                        <td>${test.name}</td>
                        <td>${formatDate(test.completedDate || test.scheduledDate)}</td>
                        <td>Within normal range</td>
                        <td><span class="status-badge status-completed">Completed</span></td>
                        <td><button class="btn-primary btn-small">View Report</button></td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}

function requestLabTest() {
    showSuccessAlert('Lab test request submitted successfully!');
}