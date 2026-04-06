// ============================================
// APPOINTMENTS SCREEN - FETCHES FROM DATABASE
// ============================================

let appointmentData = { appointments: [], doctors: [], departments: [] };

function loadAppointments(contentElement) {
    contentElement.innerHTML = loadingHTML();

    apiFetch('appointments').then(res => {
        if (!res.success) { contentElement.innerHTML = noDataHTML('Failed to load appointments'); return; }

        appointmentData = res.data;
        const apts = res.data.appointments || [];
        const doctors = res.data.doctors || [];
        const departments = res.data.departments || [];

        contentElement.innerHTML = `
        <div class="card">
            <div class="card-title">📅 Schedule New Appointment</div>
            <div class="grid">
                <div class="form-group">
                    <label>Select Department</label>
                    <select id="aptDept" onchange="filterDoctorsByDept()">
                        <option value="">All Departments</option>
                        ${departments.map(d => `<option value="${d.id}">${d.department_name}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group">
                    <label>Select Doctor</label>
                    <select id="aptDoctor">
                        ${doctors.map(d => `<option value="${d.id}">${d.first_name} ${d.last_name} - ${d.specialization || ''}</option>`).join('')}
                    </select>
                </div>
            </div>
            <div class="grid">
                <div class="form-group">
                    <label>Select Date</label>
                    <input type="date" id="aptDate" min="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label>Select Time</label>
                    <select id="aptTime">
                        ${['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30']
                            .map(t => `<option value="${t}">${t}</option>`).join('')}
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Reason for Visit</label>
                <textarea id="aptReason" placeholder="Describe your symptoms or reason for appointment"></textarea>
            </div>
            <div class="btn-group">
                <button class="btn-success" onclick="bookAppointment()">✅ Book Appointment</button>
                <button class="btn-secondary" onclick="loadAppointments(document.getElementById('appointmentsContent'))">🔄 Refresh</button>
            </div>
        </div>

        <div class="card mt-20">
            <div class="card-title">📋 Appointment History</div>
            ${apts.length === 0 ? noDataHTML('No appointments found') : `
            <table>
                <tr><th>Doctor</th><th>Department</th><th>Date & Time</th><th>Status</th><th>Actions</th></tr>
                ${apts.map(apt => `
                <tr>
                    <td>${apt.doctor || 'N/A'}</td>
                    <td>${apt.department || 'N/A'}</td>
                    <td>${formatDate(apt.appointment_date)} - ${apt.appointment_time}</td>
                    <td>${getStatusBadge(apt.status)}</td>
                    <td>
                        <button class="btn-secondary btn-small">Reschedule</button>
                        <button class="btn-danger btn-small">Cancel</button>
                    </td>
                </tr>`).join('')}
            </table>`}
        </div>`;
    });
}

function bookAppointment() {
    const doctorId = document.getElementById('aptDoctor')?.value;
    const deptId = document.getElementById('aptDept')?.value;
    const date = document.getElementById('aptDate')?.value;
    const time = document.getElementById('aptTime')?.value;
    const reason = document.getElementById('aptReason')?.value;

    if (!doctorId || !date) { showErrorAlert('Please select a doctor and date'); return; }

    apiFetch('book-appointment', 'POST', {
        doctor_id: doctorId,
        department_id: deptId,
        appointment_date: date,
        appointment_time: time,
        reason: reason
    }).then(res => {
        if (res.success) {
            showSuccessAlert('Appointment booked successfully!');
            loadAppointments(document.getElementById('appointmentsContent'));
        } else {
            showErrorAlert(res.message || 'Failed to book appointment');
        }
    });
}

function filterDoctorsByDept() {
    const deptId = document.getElementById('aptDept')?.value;
    const doctorSelect = document.getElementById('aptDoctor');
    const doctors = appointmentData.doctors || [];

    const filtered = deptId
        ? doctors.filter(d => String(d.department_id) === String(deptId))
        : doctors;

    doctorSelect.innerHTML = filtered.map(d =>
        `<option value="${d.id}">${d.first_name} ${d.last_name} - ${d.specialization || ''}</option>`
    ).join('');
}