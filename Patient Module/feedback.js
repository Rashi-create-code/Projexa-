// ============================================
// FEEDBACK SCREEN - FETCHES FROM DATABASE
// ============================================

let selectedRating = 0;

function loadFeedback(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('feedback').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load feedback'); return; }

        const feedbackList = res.data.feedback || [];
        const doctors = res.data.doctors || [];

        contentElement.innerHTML = `
        <div class="card">
            <div class="card-title">⭐ Submit Feedback</div>
            <div class="grid">
                <div class="form-group">
                    <label>Doctor</label>
                    <select id="fbDoctor">
                        ${doctors.map(d => `<option value="${d.id}">${d.first_name} ${d.last_name} - ${d.specialization || ''}</option>`).join('')}
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Rating</label>
                <div id="starRating" style="display:flex;gap:10px;font-size:30px;margin-top:10px;">
                    ${[1,2,3,4,5].map(i => `
                    <span style="cursor:pointer;opacity:0.4;" id="star${i}" onclick="selectRating(${i})">⭐</span>`).join('')}
                </div>
                <input type="hidden" id="fbRating" value="0">
            </div>
            <div class="form-group">
                <label>Comments</label>
                <textarea id="fbComments" placeholder="Share your experience..."></textarea>
            </div>
            <div class="btn-group">
                <button class="btn-success" onclick="submitFeedback()">✅ Submit Feedback</button>
                <button class="btn-secondary" onclick="loadFeedback(document.getElementById('feedbackContent'))">🔄 Refresh</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📝 My Feedback History</div>
            ${feedbackList.length === 0 ? noDataHTML('No feedback submitted yet') : `
            <table>
                <tr><th>Doctor</th><th>Date</th><th>Rating</th><th>Comments</th><th>Status</th></tr>
                ${feedbackList.map(fb => `
                <tr>
                    <td>${fb.doctor_name || 'N/A'}</td>
                    <td>${formatDate(fb.submitted_date)}</td>
                    <td>${'⭐'.repeat(fb.rating)} (${fb.rating}/5)</td>
                    <td>${fb.comments || '-'}</td>
                    <td>${getStatusBadge(fb.status)}</td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}

function selectRating(rating) {
    selectedRating = rating;
    document.getElementById('fbRating').value = rating;
    for (let i = 1; i <= 5; i++) {
        const star = document.getElementById('star' + i);
        if (star) star.style.opacity = i <= rating ? '1' : '0.4';
    }
}

function submitFeedback() {
    const doctorId = document.getElementById('fbDoctor')?.value;
    const rating = parseInt(document.getElementById('fbRating')?.value);
    const comments = document.getElementById('fbComments')?.value;

    if (!doctorId) { showErrorAlert('Please select a doctor'); return; }
    if (!rating || rating === 0) { showErrorAlert('Please select a rating'); return; }

    apiFetch('submit-feedback', 'POST', {
        doctor_id: doctorId,
        rating: rating,
        comments: comments
    }).then(res => {
        if (res.success) {
            showSuccessAlert('Feedback submitted successfully! Thank you.');
            loadFeedback(document.getElementById('feedbackContent'));
        } else {
            showErrorAlert(res.message || 'Failed to submit feedback');
        }
    });
}