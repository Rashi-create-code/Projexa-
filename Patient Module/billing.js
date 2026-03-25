// ============================================
// BILLING SCREEN
// ============================================

function loadBilling(contentElement) {
    const billing = BILLING_DATA;
    
    const html = `
        <div class="grid grid-4">
            <div class="stat-box red">
                <div class="stat-value">${formatCurrency(billing.summary.totalDue)}</div>
                <div class="stat-label">Outstanding Balance</div>
            </div>
            <div class="stat-box green">
                <div class="stat-value">${formatCurrency(billing.summary.totalPaid)}</div>
                <div class="stat-label">Total Paid</div>
            </div>
            <div class="stat-box orange">
                <div class="stat-value">${billing.summary.pendingInvoices}</div>
                <div class="stat-label">Pending Invoices</div>
            </div>
            <div class="stat-box blue">
                <div class="stat-value">Apr 15</div>
                <div class="stat-label">Last Payment</div>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📄 Pending Invoices</div>
            <table>
                <tr>
                    <th>Invoice #</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
                ${billing.invoices.map(inv => `
                    <tr>
                        <td>${inv.id}</td>
                        <td>${formatDate(inv.date)}</td>
                        <td>${inv.description}</td>
                        <td>${formatCurrency(inv.amount)}</td>
                        <td>${formatDate(inv.dueDate)}</td>
                        <td>${getStatusBadge(inv.status)}</td>
                        <td>
                            <button class="btn-success btn-small">Pay Now</button>
                            <button class="btn-primary btn-small">View</button>
                        </td>
                    </tr>
                `).join('')}
            </table>
        </div>

        <div class="card mt-20">
            <div class="card-title">💳 Payment History</div>
            <table>
                <tr>
                    <th>Date</th>
                    <th>Invoice</th>
                    <th>Amount</th>
                    <th>Payment Method</th>
                    <th>Status</th>
                    <th>Receipt</th>
                </tr>
                ${billing.paymentHistory.map(payment => `
                    <tr>
                        <td>${formatDate(payment.date)}</td>
                        <td>${payment.invoice}</td>
                        <td>${formatCurrency(payment.amount)}</td>
                        <td>${payment.method}</td>
                        <td>${getStatusBadge(payment.status)}</td>
                        <td><button class="btn-primary btn-small">Download</button></td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}