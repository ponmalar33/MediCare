/**
 * MediCare - Doctor Portal (Dashboard, Today's Schedule Timeline, Slot Schedule Manager)
 */
(function() {
  let doctorSubTab = 'dashboard'; // 'dashboard' or 'schedule'

  function renderDoctorPortal() {
    const user = window.storageService.getCurrentUser() || { name: 'Dr. Sarah Wilson', doctorId: 'doc-1' };
    const appointments = window.storageService.getAppointments().filter(a => a.doctorId === (user.doctorId || 'doc-1'));

    const todayStr = '2026-09-14';
    const todayAppointments = appointments.filter(a => a.date === todayStr);
    const upcoming = appointments.filter(a => a.status === 'Upcoming');
    const completed = appointments.filter(a => a.status === 'Completed');
    const todayRevenue = appointments.filter(a => a.status !== 'Cancelled').reduce((s, a) => s + (a.fee || 0), 0);

    return `
      <div class="animate-fade-in">
        <!-- Doctor Header Banner -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="badge badge-online">Physician Access</span>
              <span class="text-xs text-muted">MediCare Telehealth Center</span>
            </div>
            <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin: 0;">
              Good morning, ${user.name} 🩺
            </h1>
            <p class="text-sm text-muted mt-1">Here is your daily clinical agenda and telemetry queue.</p>
          </div>

          <div class="flex items-center gap-3">
            <button class="tab-pill ${doctorSubTab === 'dashboard' ? 'active' : ''}" onclick="window.switchDoctorSubTab('dashboard')">
              Today's Agenda
            </button>
            <button class="tab-pill ${doctorSubTab === 'schedule' ? 'active' : ''}" onclick="window.switchDoctorSubTab('schedule')">
              Slot Manager
            </button>
          </div>
        </div>

        ${doctorSubTab === 'dashboard' ? renderDoctorDashboardView(todayAppointments, upcoming, completed, todayRevenue, appointments) : renderDoctorScheduleView()}
      </div>
    `;
  }

  function renderDoctorDashboardView(todayAppointments, upcoming, completed, todayRevenue, allAppointments) {
    return `
      <!-- 4 Metric Cards -->
      <div class="grid gap-6 mb-8" style="grid-template-columns: repeat(4, 1fr);">
        <div class="card p-5">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-muted uppercase">Today's Visits</span>
            <div class="p-2 rounded-lg" style="background: var(--primary-light); color: var(--primary);">
              ${window.MediCareIcons.calendar(18)}
            </div>
          </div>
          <h3 class="text-2xl font-extrabold text-navy">${todayAppointments.length}</h3>
          <p class="text-xs text-muted">Scheduled Consultations</p>
        </div>

        <div class="card p-5">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-muted uppercase">Upcoming Total</span>
            <div class="p-2 rounded-lg" style="background: var(--info-light); color: var(--info);">
              ${window.MediCareIcons.clock(18)}
            </div>
          </div>
          <h3 class="text-2xl font-extrabold text-navy">${upcoming.length}</h3>
          <p class="text-xs text-muted">Active Pipeline</p>
        </div>

        <div class="card p-5">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-muted uppercase">Completed</span>
            <div class="p-2 rounded-lg" style="background: var(--success-light); color: var(--success);">
              ${window.MediCareIcons.checkCircle(18)}
            </div>
          </div>
          <h3 class="text-2xl font-extrabold text-navy">${completed.length}</h3>
          <p class="text-xs text-muted">Discharged Patients</p>
        </div>

        <div class="card p-5">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-muted uppercase">Today's Revenue</span>
            <div class="p-2 rounded-lg" style="background: #f0fdfa; color: #0d9488;">
              ${window.MediCareIcons.dollarSign(18)}
            </div>
          </div>
          <h3 class="text-2xl font-extrabold text-navy">$${todayRevenue}</h3>
          <p class="text-xs text-success font-semibold">Verified Payout</p>
        </div>
      </div>

      <!-- Today's Schedule Timeline Section -->
      <div class="card p-6 mb-8">
        <div class="flex items-center justify-between mb-6 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
          <div>
            <h3 class="text-lg font-bold text-navy" style="margin: 0;">Today's Patient Schedule Timeline</h3>
            <p class="text-xs text-muted">Update patient arrival or status directly from the queue.</p>
          </div>
          <span class="badge" style="background: #e0f2fe; color: #0284c7;">
            ${window.MediCareIcons.calendar(12)} Monday, Sep 14, 2026
          </span>
        </div>

        <!-- Hourly Timeline -->
        <div class="flex flex-col gap-4">
          ${allAppointments.slice(0, 5).map(apt => {
            const isOnline = apt.mode === 'ONLINE';
            const statusCls = `badge-${apt.status.toLowerCase().replace(/[^a-z]/g, '')}`;

            return `
              <div class="card p-4 flex items-center justify-between gap-4 flex-wrap" style="background: #fbfcfe;">
                <!-- Time & Patient Info -->
                <div class="flex items-center gap-4">
                  <div class="p-3 rounded-lg text-center" style="background: var(--primary-50); border: 1px solid var(--border-subtle); min-width: 90px;">
                    <span class="text-xs font-bold text-primary block">${apt.time}</span>
                    <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'} mt-1" style="font-size: 0.65rem; padding: 2px 6px;">
                      ${isOnline ? 'Online' : 'Offline'}
                    </span>
                  </div>

                  <div>
                    <div class="flex items-center gap-2 mb-1">
                      <h4 class="text-sm font-bold text-navy" style="margin: 0;">${apt.patientName}</h4>
                      <span class="badge ${statusCls}">${apt.status}</span>
                    </div>
                    <p class="text-xs text-muted">
                      ${apt.notes || 'Routine consultation and telemetry review.'}
                    </p>
                    <span class="text-xs text-primary font-semibold">Ref ID: ${apt.id}</span>
                  </div>
                </div>

                <!-- Doctor Actions (Completed, Cancelled, No-show) -->
                <div class="flex items-center gap-2">
                  ${isOnline && apt.status === 'Upcoming' ? `
                    <button class="btn btn-primary btn-sm" onclick="window.MediCareModals.openVideoRoom(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
                      ${window.MediCareIcons.video(14)} Start Call
                    </button>
                  ` : ''}
                  <button class="btn btn-outline btn-sm" onclick="window.confirmDoctorAction('${apt.id}', 'Completed')">
                    Mark Completed
                  </button>
                  <button class="btn btn-outline btn-sm" onclick="window.confirmDoctorAction('${apt.id}', 'No-show')">
                    Mark No-show
                  </button>
                  <button class="btn btn-danger-outline btn-sm" onclick="window.confirmDoctorAction('${apt.id}', 'Cancelled')">
                    Cancel
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function renderDoctorScheduleView() {
    return `
      <!-- Doctor Calendar & Schedule Management -->
      <div class="card p-6 mb-8">
        <div class="flex items-center justify-between mb-6 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
          <div>
            <h3 class="text-lg font-bold text-navy" style="margin: 0;">Doctor Schedule & Slot Manager</h3>
            <p class="text-xs text-muted">Configure availability for Online Telehealth vs In-Clinic visits.</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="window.addNewSlotPrompt()">
            + Add New Time Slot
          </button>
        </div>

        <div class="grid gap-6" style="grid-template-columns: 1fr 1fr;">
          <!-- Left: Online Slots -->
          <div class="card p-4" style="background: #fdfbf7; border: 1px solid #fef3c7;">
            <div class="flex items-center justify-between mb-4">
              <span class="badge badge-online flex items-center gap-1">
                ${window.MediCareIcons.video(14)} Online Telehealth Slots
              </span>
              <span class="text-xs font-semibold text-muted">Monday - Friday</span>
            </div>

            <div class="flex flex-col gap-2">
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">09:00 AM - 09:30 AM</span>
                <span class="text-xs text-success font-semibold">Active</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">10:00 AM - 10:30 AM</span>
                <span class="text-xs text-success font-semibold">Active</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">11:00 AM - 11:30 AM</span>
                <span class="text-xs text-success font-semibold">Active</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">02:30 PM - 03:00 PM</span>
                <span class="text-xs text-success font-semibold">Active</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
            </div>
          </div>

          <!-- Right: Offline In-Clinic Slots -->
          <div class="card p-4" style="background: #f0fdfa; border: 1px solid #ccfbf1;">
            <div class="flex items-center justify-between mb-4">
              <span class="badge badge-offline flex items-center gap-1">
                ${window.MediCareIcons.building(14)} Offline In-Clinic Slots
              </span>
              <span class="text-xs font-semibold text-muted">Dedicated Clinical Facilities</span>
            </div>

            <div class="flex flex-col gap-2">
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">01:30 PM - 02:00 PM</span>
                <span class="text-xs text-success font-semibold">Room 402</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">03:30 PM - 04:00 PM</span>
                <span class="text-xs text-success font-semibold">Room 402</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
              <div class="flex items-center justify-between p-2 rounded bg-white border border-gray-200">
                <span class="text-xs font-bold text-navy">04:30 PM - 05:00 PM</span>
                <span class="text-xs text-success font-semibold">Room 402</span>
                <button class="btn btn-ghost btn-sm text-xs text-danger" onclick="alert('Slot disabled.')">Disable</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Doctor Action Handlers
  window.switchDoctorSubTab = function(tab) {
    doctorSubTab = tab;
    const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
    if (root) root.innerHTML = renderDoctorPortal();
  };

  window.confirmDoctorAction = async function(aptId, status) {
    if (confirm(`Confirm status change: Are you sure you want to mark this appointment as "${status}"?`)) {
      try {
        await window.apiService.updateAppointmentStatus(aptId, status);
        window.showToast(`Appointment marked as ${status}.`, 'success');
        const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
        if (root) root.innerHTML = renderDoctorPortal();
      } catch (e) {
        window.showToast(e.message, 'error');
      }
    }
  };

  window.addNewSlotPrompt = function() {
    const time = prompt('Enter new slot time (e.g. 05:30 PM):', '05:30 PM');
    if (time) {
      window.showToast(`Slot ${time} added to your schedule.`, 'success');
    }
  };

  window.renderDoctorPortal = renderDoctorPortal;
})();
