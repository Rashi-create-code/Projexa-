// ============================================
// APPOINTMENTS SCREEN
// ============================================

function loadAppointments(contentElement) {
    const html = `
        <div class="card">
            <div class="card-title">📅 Schedule New Appointment</div>
            
            <div class="grid">
                <div class="form-group">
                    <label>Select Department</label>
                    <select>
                        ${DEPARTMENTS_DATA.map(dept => `<option>${dept.name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Select Doctor</label>
                    <select>
                        ${DOCTORS_DATA.map(doc => `<option>${doc.name} - ${doc.specialization}</option>`).join('')}
                    </select>
                </div>
            </div>

            <div class="form-group">
                <label>Select Date</label>
                <input type="date" id="appointmentDate">
            </div>

            <div class="form-group">
                <label>Select Time Slot</label>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px;">
                    ${['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '2:00 PM', '2:30 PM'].map(slot => `
                        <button class="btn-secondary btn-small" style="padding: 8px 12px;">${slot}</button>
                    `).join('')}
                </div>
            </div>

            <div class="form-group">
                <label>Reason for Visit</label>
                <textarea placeholder="Describe your symptoms or reason for appointment"></textarea>
            </div>

            <div class="btn-group">
                <button class="btn-success" onclick="bookAppointment()">✅ Book Appointment</button>
                <button class="btn-secondary">Cancel</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📋 Appointment History</div>
            <table>
                <tr>
                    <th>Doctor</th>
                    <th>Department</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
                ${APPOINTMENTS_DATA.map(apt => `
                    <tr>
                        <td>${apt.doctor}</td>
                        <td>${apt.department}</td>
                        <td>${formatDate(apt.date)} - ${apt.time}</td>
                        <td>${getStatusBadge(apt.status)}</td>
                        <td>
                            <button class="btn-secondary btn-small">Reschedule</button>
                            <button class="btn-danger btn-small">Cancel</button>
                        </td>
                    </tr>
                `).join('')}
            </table>
        </div>
    `;

    contentElement.innerHTML = html;
}

function bookAppointment() {
    showSuccessAlert('Appointment booked successfully!');
}