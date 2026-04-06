// ============================================
// BILLING SCREEN - FETCHES FROM DATABASE
// ============================================

function loadBilling(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('billing').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load billing'); return; }

        const billing = res.data;
        const summary = billing.summary || {};
        const invoices = billing.invoices || [];
        const payments = billing.paymentHistory || [];

        contentElement.innerHTML = `
        <div class="grid grid-4">
            <div class="stat-box red">
                <div class="stat-value">${formatCurrency(summary.totalDue)}</div>
                <div class="stat-label">Outstanding Balance</div>
            </div>
            <div class="stat-box green">
                <div class="stat-value">${formatCurrency(summary.totalPaid)}</div>
                <div class="stat-label">Total Paid</div>
            </div>
            <div class="stat-box orange">
                <div class="stat-value">${summary.pendingInvoices}</div>
                <div class="stat-label">Pending Invoices</div>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📄 Invoices</div>
            ${invoices.length === 0 ? noDataHTML('No invoices found') : `
            <table>
                <tr><th>Invoice #</th><th>Date</th><th>Description</th><th>Amount</th><th>Due Date</th><th>Status</th><th>Action</th></tr>
                ${invoices.map(inv => `
                <tr>
                    <td>${inv.invoice_id}</td>
                    <td>${formatDate(inv.invoice_date)}</td>
                    <td>${inv.description}</td>
                    <td>${formatCurrency(inv.amount)}</td>
                    <td>${formatDate(inv.due_date)}</td>
                    <td>${getStatusBadge(inv.status)}</td>
                    <td>
                        ${inv.status === 'Pending' ? '<button class="btn-success btn-small">Pay Now</button>' : ''}
                        <button class="btn-primary btn-small">View</button>
                    </td>
                </tr>`).join('')}
            </table>`}
        </div>

        <div class="card mt-20">
            <div class="card-title">💳 Payment History</div>
            ${payments.length === 0 ? noDataHTML('No payment history') : `
            <table>
                <tr><th>Date</th><th>Amount</th><th>Method</th><th>Status</th></tr>
                ${payments.map(p => `
                <tr>
                    <td>${formatDate(p.payment_date)}</td>
                    <td>${formatCurrency(p.amount)}</td>
                    <td>${p.payment_method}</td>
                    <td>${getStatusBadge(p.status)}</td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}