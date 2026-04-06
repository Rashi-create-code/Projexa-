// ============================================
// INSURANCE SCREEN - FETCHES FROM DATABASE
// ============================================

function loadInsurance(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('insurance').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load insurance'); return; }

        const policy = res.data.policy;
        const claims = res.data.claims || [];

        if (!policy) {
            contentElement.innerHTML = noDataHTML('No insurance policy found. Please contact the hospital to add your insurance.');
            return;
        }

        const coverageUsedPercent = policy.coverage_limit
            ? Math.min(100, Math.round((claims.reduce((s, c) => s + parseFloat(c.claimed_amount || 0), 0) / policy.coverage_limit) * 100))
            : 0;

        contentElement.innerHTML = `
        <div class="card">
            <div class="card-title">🛡️ Insurance Policy Details</div>
            <div class="grid">
                <div class="info-group"><div class="info-label">Insurance Provider</div><div class="info-value">${policy.insurance_provider || 'N/A'}</div></div>
                <div class="info-group"><div class="info-label">Policy Number</div><div class="info-value">${policy.policy_number || 'N/A'}</div></div>
                <div class="info-group"><div class="info-label">Policy Type</div><div class="info-value">${policy.policy_type || 'N/A'}</div></div>
                <div class="info-group"><div class="info-label">Coverage Limit</div><div class="info-value">${formatCurrency(policy.coverage_limit)}</div></div>
                <div class="info-group"><div class="info-label">Annual Deductible</div><div class="info-value">${formatCurrency(policy.annual_deductible)}</div></div>
                <div class="info-group"><div class="info-label">Co-Insurance</div><div class="info-value">${policy.co_insurance || 0}%</div></div>
                <div class="info-group"><div class="info-label">Start Date</div><div class="info-value">${formatDate(policy.start_date)}</div></div>
                <div class="info-group"><div class="info-label">Expiry Date</div><div class="info-value">${formatDate(policy.expiry_date)}</div></div>
                <div class="info-group"><div class="info-label">Status</div><div class="info-value">${getStatusBadge(policy.status)}</div></div>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📊 Coverage Summary</div>
            <div class="info-group">
                <div class="info-label">Coverage Used (${coverageUsedPercent}%)</div>
                <div class="progress-bar" style="background:#eee;border-radius:5px;height:10px;margin-top:8px;">
                    <div style="width:${coverageUsedPercent}%;background:#2d6fb7;height:100%;border-radius:5px;"></div>
                </div>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📋 Claims Status</div>
            ${claims.length === 0 ? noDataHTML('No claims found') : `
            <table>
                <tr><th>Claim ID</th><th>Submitted Date</th><th>Amount</th><th>Status</th></tr>
                ${claims.map(c => `
                <tr>
                    <td>${c.claim_id}</td>
                    <td>${formatDate(c.submitted_date)}</td>
                    <td>${formatCurrency(c.claimed_amount)}</td>
                    <td>${getStatusBadge(c.status)}</td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}