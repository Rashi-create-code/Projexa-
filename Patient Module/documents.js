// ============================================
// INSURANCE SCREEN
// ============================================

function loadInsurance(contentElement) {
    const insurance = INSURANCE_DATA;
    
    const html = `
        <div class="card">
            <div class="card-title">🛡️ Insurance Policy Details</div>
            <div class="grid">
                <div class="info-group">
                    <div class="info-label">Insurance Provider</div>
                    <div class="info-value">${insurance.policy.provider}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Policy Number</div>
                    <div class="info-value">${insurance.policy.policyNumber}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Policy Type</div>
                    <div class="info-value">${insurance.policy.policyType}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Coverage Limit</div>
                    <div class="info-value">${formatCurrency(insurance.policy.coverageLimit)}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Annual Deductible</div>
                    <div class="info-value">${formatCurrency(insurance.policy.annualDeductible)}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Co-Insurance</div>
                    <div class="info-value">${insurance.policy.coInsurance}%</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Policy Start Date</div>
                    <div class="info-value">${formatDate(insurance.policy.startDate)}</div>
                </div>
                <div class="info-group">
                    <div class="info-label">Policy Expiry Date</div>
                    <div class="info-value">${formatDate(insurance.policy.expiryDate)}</div>
                </div>
            </div>
            <div class="btn-group">
                <button class="btn-primary">Edit Policy</button>
                <button class="btn-secondary">Download Policy Document</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📊 Coverage Summary</div>
            <div class="grid">
                <div class="info-group">
                    <div class="info-label">Total Coverage Used</div>
                    <div class="info-value">${formatCurrency(insurance.coverage.totalUsed)}</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${insurance.coverage.percentageUsed}%;"></div>
                    </div>
                </div>
                <div class="info-group">
                    <div class="info-label">Remaining Coverage</div>
                    <div class="info-value">${formatCurrency(insurance.coverage.remaining)}</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${100 - insurance.coverage.percentageUsed}%;"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📋 Claims Status</div>
            <table>
                <tr>
                    <th>Claim ID</th>
                    <th>Date Submitted</th>
                    <th>Amount Claimed</th>
                    <th>Stage</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
                ${insurance.claims.map(claim => `
                    <tr>
                        <td>${claim.id}</td>
                        <td>${formatDate(claim.submittedDate)}</td>
                        <td>${formatCurrency(claim.claimedAmount)}</td>
                        <td>
                            <div style="display: flex; gap: 4px; font-size: 11px;">
                                ${claim.stages.submitted ? '<span class="badge badge-green">✓ Submitted</span>' : '<span class="badge">Submitted</span>'}
                                ${claim.stages.inReview ? '<span class="badge badge-green">✓ In Review</span>' : '<span class="badge">In Review</span>'}
                                ${claim.stages.approved ? '<span class="badge badge-green">✓ Approved</span>' : '<span class="badge">Approved</span>'}
                            </div>
                        </td>
                        <td>${getStatusBadge(claim.status)}</td>
                        <td><button class="btn-primary btn-small">View Details</button></td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}