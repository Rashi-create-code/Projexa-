// ============================================
// DOCUMENTS SCREEN - FETCHES FROM DATABASE
// ============================================

function loadDocuments(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('documents').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load documents'); return; }

        const docs = res.data || [];
        const typeIcons = {
            'lab_report': '🔬',
            'medical_report': '📋',
            'xray': '🖼️',
            'prescription': '💊',
            'insurance': '🛡️'
        };

        contentElement.innerHTML = `
        <div class="card">
            <div class="card-title">📂 My Medical Documents</div>
            ${docs.length === 0 ? noDataHTML('No documents found. Documents uploaded by your doctor will appear here.') : `
            <table>
                <tr><th>Document Name</th><th>Type</th><th>Upload Date</th><th>Size</th><th>Status</th><th>Action</th></tr>
                ${docs.map(d => `
                <tr>
                    <td>${typeIcons[d.document_type] || '📄'} ${d.document_name || 'Untitled'}</td>
                    <td>${d.document_type || 'N/A'}</td>
                    <td>${formatDate(d.uploaded_date)}</td>
                    <td>${d.file_size ? Math.round(d.file_size / 1024) + ' KB' : 'N/A'}</td>
                    <td>${getStatusBadge(d.status)}</td>
                    <td>
                        <button class="btn-primary btn-small">View</button>
                        <button class="btn-secondary btn-small">Download</button>
                    </td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}