/**
 * MediCare - My Appointments Management View
 */
(function() {
  let currentTab = 'all';

  function renderMyAppointmentsPage() {
    const user = window.storageService.getCurrentUser() || { id: 'usr-1' };
    let appointments = window.storageService.getAppointments();
    if (user.role === 'PATIENT') {
      appointments = appointments.filter(a => a.patientId === user.id || a.patientId === 'usr-1');
    }

    // Tab counts
    const upcomingCount = appointments.filter(a => a.status === 'Upcoming').length;
    const completedCount = appointments.filter(a => a.status === 'Completed').length;
    const cancelledCount = appointments.filter(a => a.status === 'Cancelled').length;
    const noshowCount = appointments.filter(a => a.status === 'No-show').length;

    // Filter by active tab
    let filtered = appointments;
    if (currentTab !== 'all') {
      filtered = appointments.filter(a => a.status.toLowerCase() === currentTab.toLowerCase());
    }

    return `
      <div class="animate-fade-in">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <div>
            <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin-bottom: 4px;">
              My Appointments
            </h1>
            <p class="text-sm text-muted">Manage your healthcare consultations, view records, and join telehealth calls.</p>
          </div>
          <button class="btn btn-primary" onclick="window.appRouter.navigate('book-appointment')">
            ${window.MediCareIcons.calendar(16)} Book New Appointment
          </button>
        </div>

        <!-- Filter Tabs (Upcoming, Completed, Cancelled, No-show) -->
        <div class="tabs-header">
          <button class="tab-btn ${currentTab === 'all' ? 'active' : ''}" onclick="window.setAppointmentTab('all')">
            All Appointments <span class="badge" style="background: #f1f5f9; color: #475569;">${appointments.length}</span>
          </button>
          <button class="tab-btn ${currentTab === 'upcoming' ? 'active' : ''}" onclick="window.setAppointmentTab('upcoming')">
            Upcoming <span class="badge badge-upcoming">${upcomingCount}</span>
          </button>
          <button class="tab-btn ${currentTab === 'completed' ? 'active' : ''}" onclick="window.setAppointmentTab('completed')">
            Completed <span class="badge badge-completed">${completedCount}</span>
          </button>
          <button class="tab-btn ${currentTab === 'cancelled' ? 'active' : ''}" onclick="window.setAppointmentTab('cancelled')">
            Cancelled <span class="badge badge-cancelled">${cancelledCount}</span>
          </button>
          <button class="tab-btn ${currentTab === 'no-show' ? 'active' : ''}" onclick="window.setAppointmentTab('no-show')">
            No-show <span class="badge badge-noshow">${noshowCount}</span>
          </button>
        </div>

        <!-- Appointments Container: Modern Data Table -->
        ${filtered.length === 0 ? `
          <div class="card empty-state">
            <div class="empty-state-icon">
              ${window.MediCareIcons.calendar(32)}
            </div>
            <h3 class="empty-state-title">No ${currentTab} appointments</h3>
            <p class="empty-state-desc">"Book an appointment with a doctor to see it here."</p>
            <button class="btn btn-primary" onclick="window.appRouter.navigate('book-appointment')">
              Find a Doctor
            </button>
          </div>
        ` : `
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialty</th>
                  <th>Date & Time</th>
                  <th>Mode</th>
                  <th>Consultation Fee</th>
                  <th>Status</th>
                  <th style="text-align: right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(apt => {
                  const isOnline = apt.mode === 'ONLINE';
                  const statusCls = `badge-${apt.status.toLowerCase().replace(/[^a-z]/g, '')}`;

                  let statusIcon = window.MediCareIcons.clock(12);
                  if (apt.status === 'Completed') statusIcon = window.MediCareIcons.checkCircle(12);
                  if (apt.status === 'Cancelled') statusIcon = window.MediCareIcons.xCircle(12);
                  if (apt.status === 'No-show') statusIcon = window.MediCareIcons.alertCircle(12);

                  return `
                    <tr>
                      <!-- Doctor Column -->
                      <td>
                        <div class="flex items-center gap-3">
                          <img src="${apt.doctorAvatar || 'assets/images/hero.jpg'}" alt="${apt.doctorName}" style="width: 42px; height: 42px; border-radius: 50%; object-fit: cover;" />
                          <div>
                            <span class="font-bold text-navy block text-sm">${apt.doctorName}</span>
                            <span class="text-xs text-muted font-mono">${apt.id}</span>
                          </div>
                        </div>
                      </td>

                      <!-- Specialty -->
                      <td>
                        <span class="text-sm font-semibold text-navy">${apt.specialty}</span>
                      </td>

                      <!-- Date & Time -->
                      <td>
                        <div class="text-sm font-semibold text-dark">${apt.date}</div>
                        <div class="text-xs text-muted">${apt.time}</div>
                      </td>

                      <!-- Mode -->
                      <td>
                        <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                          ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
                          ${isOnline ? 'Online' : 'In-Clinic'}
                        </span>
                      </td>

                      <!-- Fee -->
                      <td>
                        <span class="text-sm font-bold text-navy">$${apt.fee}</span>
                      </td>

                      <!-- Status Badge -->
                      <td>
                        <span class="badge ${statusCls}">
                          ${statusIcon} ${apt.status}
                        </span>
                      </td>

                      <!-- Actions -->
                      <td style="text-align: right;">
                        <div class="flex items-center justify-end gap-2">
                          <button class="btn btn-outline btn-sm" onclick="window.MediCareModals.openAppointmentDetails(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
                            Details
                          </button>
                          ${isOnline && apt.status === 'Upcoming' ? `
                            <button class="btn btn-primary btn-sm" onclick="window.MediCareModals.openVideoRoom(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
                              ${window.MediCareIcons.video(14)} Join Call
                            </button>
                          ` : ''}
                          ${!isOnline && apt.status === 'Upcoming' ? `
                            <button class="btn btn-primary btn-sm" onclick="window.MediCareModals.openClinicMap(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
                              ${window.MediCareIcons.building(14)} Clinic Map
                            </button>
                          ` : ''}
                          ${apt.status === 'Upcoming' ? `
                            <button class="btn btn-danger-outline btn-sm" onclick="window.cancelAppointmentPrompt('${apt.id}')">
                              Cancel
                            </button>
                          ` : ''}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  window.setAppointmentTab = function(tabName) {
    currentTab = tabName;
    const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
    if (root) {
      root.innerHTML = renderMyAppointmentsPage();
    }
  };

  window.cancelAppointmentPrompt = async function(aptId) {
    if (confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
      try {
        await window.apiService.updateAppointmentStatus(aptId, 'Cancelled');
        window.showToast('Appointment has been cancelled.', 'info');
        const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
        if (root) root.innerHTML = renderMyAppointmentsPage();
      } catch (e) {
        window.showToast(e.message, 'error');
      }
    }
  };

  window.renderMyAppointmentsPage = renderMyAppointmentsPage;
})();
