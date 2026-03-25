// ============================================
// FEEDBACK SCREEN
// ============================================

function loadFeedback(contentElement) {
    const html = `
        <div class="card">
            <div class="card-title">⭐ Submit Feedback</div>
            <div class="grid">
                <div class="form-group">
                    <label>Doctor</label>
                    <select>
                        ${DOCTORS_DATA.map(doc => `<option>${doc.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Appointment Date</label>
                    <select>
                        ${APPOINTMENTS_DATA.map(apt => `<option>${formatDate(apt.date)}</option>`).join('')}
                    </select>
                </div>
            </div>

            <div class="form-group">
                <label>Rating</label>
                <div style="display: flex; gap: 15px; font-size: 30px; margin-top: 10px;">
                    <span style="cursor: pointer;" onclick="selectRating(1)">⭐</span>
                    <span style="cursor: pointer;" onclick="selectRating(2)">⭐</span>
                    <span style="cursor: pointer;" onclick="selectRating(3)">⭐</span>
                    <span style="cursor: pointer;" onclick="selectRating(4)">⭐</span>
                    <span style="cursor: pointer;" onclick="selectRating(5)">⭐</span>
                </div>
            </div>

            <div class="form-group">
                <label>Comments</label>
                <textarea placeholder="Share your experience with the doctor and hospital staff..."></textarea>
            </div>

            <div class="btn-group">
                <button class="btn-success" onclick="submitFeedback()">✅ Submit Feedback</button>
                <button class="btn-secondary">Cancel</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📝 My Feedback History</div>
            <table>
                <tr>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Rating</th>
                    <th>Comments</th>
                    <th>Status</th>
                </tr>
                ${FEEDBACK_DATA.map(fb => `
                    <tr>
                        <td>${fb.doctorName}</td>
                        <td>${formatDate(fb.appointmentDate)}</td>
                        <td>${'⭐'.repeat(fb.rating)} (${fb.rating}/5)</td>
                        <td>${fb.comments}</td>
                        <td>${getStatusBadge(fb.status)}</td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}

function selectRating(rating) {
    console.log('Selected rating:', rating);
}

function submitFeedback() {
    showSuccessAlert('Feedback submitted successfully! Thank you for your feedback.');
}