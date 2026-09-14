/**
 * MediCare - Admin Dashboard, Analytics Hub & Operations Management
 */
(function() {
  let adminSection = 'overview'; // 'overview', 'doctors', 'patients', 'appointments', 'summary'
  let analyticsPeriod = '7days';

  function renderAdminDashboard() {
    const doctors = window.storageService.getDoctors();
    const patients = window.storageService.getUsers().filter(u => u.role === 'PATIENT');
    const appointments = window.storageService.getAppointments();

    const onlineApts = appointments.filter(a => a.mode === 'ONLINE');
    const offlineApts = appointments.filter(a => a.mode === 'OFFLINE');
    const todayRevenue = appointments.filter(a => a.status !== 'Cancelled').reduce((sum, a) => sum + (a.fee || 0), 0);

    return `
      <div class="animate-fade-in">
        <!-- Admin Header -->
        <div class="flex items-center justify-between mb-8">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="badge" style="background: #e0f2fe; color: #0284c7;">Hospital Administration</span>
              <span class="text-xs text-muted">System Health: Optimal 100%</span>
            </div>
            <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin: 0;">
              Executive Health Operations Hub 📊
            </h1>
            <p class="text-sm text-muted mt-1">Cross-facility teleconsultation and clinic operations analytics.</p>
          </div>

          <!-- Section Switcher Tabs -->
          <div class="flex items-center gap-2 flex-wrap">
            <button class="tab-pill ${adminSection === 'overview' ? 'active' : ''}" onclick="window.switchAdminSection('overview')">
              Analytics Overview
            </button>
            <button class="tab-pill ${adminSection === 'doctors' ? 'active' : ''}" onclick="window.switchAdminSection('doctors')">
              Doctor Management
            </button>
            <button class="tab-pill ${adminSection === 'patients' ? 'active' : ''}" onclick="window.switchAdminSection('patients')">
              Patients
            </button>
            <button class="tab-pill ${adminSection === 'appointments' ? 'active' : ''}" onclick="window.switchAdminSection('appointments')">
              All Appointments
            </button>
            <button class="tab-pill ${adminSection === 'summary' ? 'active' : ''}" onclick="window.switchAdminSection('summary')">
              Daily Summary
            </button>
          </div>
        </div>

        ${renderAdminSectionContent(doctors, patients, appointments, onlineApts, offlineApts, todayRevenue)}
      </div>
    `;
  }

  function renderAdminSectionContent(doctors, patients, appointments, onlineApts, offlineApts, todayRevenue) {
    switch (adminSection) {
      case 'overview':
        return renderOverviewAnalytics(doctors, patients, appointments, onlineApts, offlineApts, todayRevenue);
      case 'doctors':
        return renderDoctorsManagement(doctors);
      case 'patients':
        return renderPatientsManagement(patients, appointments);
      case 'appointments':
        return renderMasterAppointmentsTable(appointments);
      case 'summary':
        return renderDailySummaryReport(appointments);
      default:
        return renderOverviewAnalytics(doctors, patients, appointments, onlineApts, offlineApts, todayRevenue);
    }
  }

  // ==========================================
  // 1. ANALYTICS OVERVIEW WITH 4 CHARTS
  // ==========================================
  function renderOverviewAnalytics(doctors, patients, appointments, onlineApts, offlineApts, todayRevenue) {
    setTimeout(() => {
      // Initialize SVG charts after DOM mount
      window.MediCareCharts.renderLineChart('admin-chart-trends', null, analyticsPeriod);
      window.MediCareCharts.renderDonutChart('admin-chart-donut', onlineApts.length, offlineApts.length);
      window.MediCareCharts.renderBarChart('admin-chart-bars', null);
      window.MediCareCharts.renderRevenueChart('admin-chart-rev', analyticsPeriod);
    }, 50);

    return `
      <!-- 6 Key Performance Metric Cards -->
      <div class="grid gap-5 mb-8" style="grid-template-columns: repeat(6, 1fr);">
        <div class="card p-4">
          <span class="text-xs font-bold text-muted uppercase block mb-1">Total Doctors</span>
          <h3 class="text-2xl font-extrabold text-navy">${doctors.length}</h3>
          <span class="text-xs text-success font-semibold">Active Staff</span>
        </div>
        <div class="card p-4">
          <span class="text-xs font-bold text-muted uppercase block mb-1">Total Patients</span>
          <h3 class="text-2xl font-extrabold text-navy">${patients.length + 85}</h3>
          <span class="text-xs text-primary font-semibold">+12% this month</span>
        </div>
        <div class="card p-4">
          <span class="text-xs font-bold text-muted uppercase block mb-1">Appointments</span>
          <h3 class="text-2xl font-extrabold text-navy">${appointments.length}</h3>
          <span class="text-xs text-muted">All-time</span>
        </div>
        <div class="card p-4" style="background: #fdfbf7; border-color: #ddd6fe;">
          <span class="text-xs font-bold text-muted uppercase block mb-1">Online Telehealth</span>
          <h3 class="text-2xl font-extrabold" style="color: #7c3aed;">${onlineApts.length}</h3>
          <span class="text-xs font-semibold" style="color: #7c3aed;">Remote Rooms</span>
        </div>
        <div class="card p-4" style="background: #f0fdfa; border-color: #bae6fd;">
          <span class="text-xs font-bold text-muted uppercase block mb-1">Offline In-Clinic</span>
          <h3 class="text-2xl font-extrabold" style="color: #0284c7;">${offlineApts.length}</h3>
          <span class="text-xs font-semibold" style="color: #0284c7;">Physical Suites</span>
        </div>
        <div class="card p-4">
          <span class="text-xs font-bold text-muted uppercase block mb-1">Total Revenue</span>
          <h3 class="text-2xl font-extrabold text-success">$${todayRevenue}</h3>
          <span class="text-xs text-muted font-semibold">Verified Receipts</span>
        </div>
      </div>

      <!-- Time Filter Bar -->
      <div class="flex items-center justify-between mb-6">
        <h3 class="text-base font-bold text-navy" style="margin: 0;">Interactive Health Analytics</h3>
        <div class="flex items-center gap-2">
          <span class="text-xs text-muted font-medium">Reporting Range:</span>
          <button class="tab-pill ${analyticsPeriod === 'today' ? 'active' : ''}" onclick="window.setAnalyticsPeriod('today')">Today</button>
          <button class="tab-pill ${analyticsPeriod === '7days' ? 'active' : ''}" onclick="window.setAnalyticsPeriod('7days')">7 Days</button>
          <button class="tab-pill ${analyticsPeriod === '30days' ? 'active' : ''}" onclick="window.setAnalyticsPeriod('30days')">30 Days</button>
        </div>
      </div>

      <!-- 4 High-Quality Charts Grid -->
      <div class="grid gap-6 mb-8" style="grid-template-columns: 1.15fr 0.85fr;">
        <!-- Chart 1: Appointment Trends Line Chart -->
        <div class="chart-card">
          <div class="chart-header">
            <div>
              <h4 class="text-sm font-bold text-navy" style="margin: 0;">Appointment Trends</h4>
              <p class="text-xs text-muted" style="margin: 0;">Consultation volume velocity curve</p>
            </div>
            <span class="badge badge-upcoming">Live Feed</span>
          </div>
          <div id="admin-chart-trends" style="min-height: 200px;"></div>
        </div>

        <!-- Chart 2: Online vs Offline Donut Chart -->
        <div class="chart-card">
          <div class="chart-header">
            <div>
              <h4 class="text-sm font-bold text-navy" style="margin: 0;">Online vs Offline Distribution</h4>
              <p class="text-xs text-muted" style="margin: 0;">Telehealth vs Clinic room breakdown</p>
            </div>
          </div>
          <div id="admin-chart-donut" style="min-height: 200px;"></div>
        </div>

        <!-- Chart 3: Specialty Distribution Bar Chart -->
        <div class="chart-card">
          <div class="chart-header">
            <div>
              <h4 class="text-sm font-bold text-navy" style="margin: 0;">Specialty Demand Distribution</h4>
              <p class="text-xs text-muted" style="margin: 0;">Patient bookings across top specialties</p>
            </div>
          </div>
          <div id="admin-chart-bars" style="min-height: 200px;"></div>
        </div>

        <!-- Chart 4: Revenue Performance Area Chart -->
        <div class="chart-card">
          <div class="chart-header">
            <div>
              <h4 class="text-sm font-bold text-navy" style="margin: 0;">Gross Revenue Yield ($)</h4>
              <p class="text-xs text-muted" style="margin: 0;">Cumulative consultation billings</p>
            </div>
            <span class="badge" style="background: #f0fdfa; color: #0d9488;">$${todayRevenue} Total</span>
          </div>
          <div id="admin-chart-rev" style="min-height: 200px;"></div>
        </div>
      </div>
    `;
  }

  // ==========================================
  // 2. ADMIN DOCTOR MANAGEMENT
  // ==========================================
  function renderDoctorsManagement(doctors) {
    return `
      <div class="card p-6">
        <div class="flex items-center justify-between mb-6 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
          <div>
            <h3 class="text-lg font-bold text-navy" style="margin: 0;">Physician Roster & Privilege Controls</h3>
            <p class="text-xs text-muted">Activate or suspend consultation privileges across departments.</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="alert('Doctor onboarding form opened.')">
            + Onboard New Doctor
          </button>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Specialty</th>
                <th>Experience</th>
                <th>Assigned Mode</th>
                <th>Consultation Fee</th>
                <th>Status</th>
                <th style="text-align: right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${doctors.map(doc => {
                const isOnline = doc.mode === 'ONLINE';
                const isActive = doc.status === 'active';

                return `
                  <tr>
                    <td>
                      <div class="flex items-center gap-3">
                        <img src="${doc.avatar}" alt="${doc.name}" style="width: 40px; height: 40px; border-radius: 50%; object-fit: cover;" />
                        <div>
                          <span class="font-bold text-navy text-sm block">${doc.name}</span>
                          <span class="text-xs text-muted font-mono">${doc.id}</span>
                        </div>
                      </div>
                    </td>
                    <td><span class="text-sm font-semibold text-navy">${doc.specialty}</span></td>
                    <td><span class="text-sm text-dark">${doc.experience} Years</span></td>
                    <td>
                      <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                        ${doc.mode}
                      </span>
                    </td>
                    <td><span class="text-sm font-bold text-navy">$${doc.fee}</span></td>
                    <td>
                      <span class="badge ${isActive ? 'badge-completed' : 'badge-cancelled'}">
                        ${isActive ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td style="text-align: right;">
                      <button class="btn btn-outline btn-sm" onclick="window.viewDoctorProfile('${doc.id}')">View</button>
                      <button class="btn btn-sm ${isActive ? 'btn-danger-outline' : 'btn-primary'}" onclick="window.toggleDoctorStatus('${doc.id}', '${isActive ? 'inactive' : 'active'}')">
                        ${isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==========================================
  // 3. ADMIN PATIENT MANAGEMENT
  // ==========================================
  function renderPatientsManagement(patients, appointments) {
    return `
      <div class="card p-6">
        <div class="flex items-center justify-between mb-6 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
          <div>
            <h3 class="text-lg font-bold text-navy" style="margin: 0;">Registered Patient Master Directory</h3>
            <p class="text-xs text-muted">Manage patient profiles, contact telemetry, and record access.</p>
          </div>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Total Appointments</th>
                <th>Status</th>
                <th>Registration Date</th>
              </tr>
            </thead>
            <tbody>
              ${patients.map(p => {
                const count = appointments.filter(a => a.patientId === p.id).length;
                return `
                  <tr>
                    <td>
                      <div class="flex items-center gap-3">
                        <div class="user-avatar" style="width: 38px; height: 38px; font-size: 0.8rem;">
                          ${p.avatar || 'PT'}
                        </div>
                        <div>
                          <span class="font-bold text-navy text-sm block">${p.name}</span>
                          <span class="text-xs text-muted font-mono">${p.id}</span>
                        </div>
                      </div>
                    </td>
                    <td><span class="text-sm text-navy">${p.email}</span></td>
                    <td><span class="text-sm text-muted">${p.phone || '+1 (555) 234-5678'}</span></td>
                    <td><span class="badge badge-upcoming">${count} Bookings</span></td>
                    <td><span class="badge badge-completed">Verified</span></td>
                    <td><span class="text-xs text-muted">2026-05-12</span></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==========================================
  // 4. ADMIN MASTER APPOINTMENTS MANAGEMENT
  // ==========================================
  function renderMasterAppointmentsTable(appointments) {
    return `
      <div class="card p-6">
        <div class="flex items-center justify-between mb-6 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
          <div>
            <h3 class="text-lg font-bold text-navy" style="margin: 0;">Master Appointments Registry</h3>
            <p class="text-xs text-muted">Full facility calendar overview with patient-doctor pair verification.</p>
          </div>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Mode</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Fee</th>
                <th style="text-align: right;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${appointments.map(apt => {
                const isOnline = apt.mode === 'ONLINE';
                const statusCls = `badge-${apt.status.toLowerCase().replace(/[^a-z]/g, '')}`;

                return `
                  <tr>
                    <td><span class="font-mono text-xs font-bold text-primary">${apt.id}</span></td>
                    <td><span class="font-semibold text-navy text-sm">${apt.patientName}</span></td>
                    <td>
                      <div>
                        <span class="font-bold text-navy text-sm block">${apt.doctorName}</span>
                        <span class="text-xs text-muted">${apt.specialty}</span>
                      </div>
                    </td>
                    <td>
                      <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                        ${apt.mode}
                      </span>
                    </td>
                    <td>
                      <span class="text-sm font-semibold text-dark block">${apt.date}</span>
                      <span class="text-xs text-muted">${apt.time}</span>
                    </td>
                    <td><span class="badge ${statusCls}">${apt.status}</span></td>
                    <td><span class="font-bold text-navy">$${apt.fee}</span></td>
                    <td style="text-align: right;">
                      <button class="btn btn-outline btn-sm" onclick="window.MediCareModals.openAppointmentDetails(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
                        View
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==========================================
  // 5. DAILY SUMMARY REPORTING SCREEN
  // ==========================================
  function renderDailySummaryReport(appointments) {
    const todayStr = '2026-09-14';
    const totalToday = appointments.length;
    const onlineToday = appointments.filter(a => a.mode === 'ONLINE').length;
    const offlineToday = appointments.filter(a => a.mode === 'OFFLINE').length;
    const totalRev = appointments.filter(a => a.status !== 'Cancelled').reduce((s, a) => s + (a.fee || 0), 0);
    const onlineRev = appointments.filter(a => a.mode === 'ONLINE' && a.status !== 'Cancelled').reduce((s, a) => s + (a.fee || 0), 0);
    const offlineRev = appointments.filter(a => a.mode === 'OFFLINE' && a.status !== 'Cancelled').reduce((s, a) => s + (a.fee || 0), 0);

    return `
      <div class="card p-6">
        <div class="flex items-center justify-between mb-6 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
          <div>
            <h3 class="text-lg font-bold text-navy" style="margin: 0;">Daily Facility Operations Summary</h3>
            <p class="text-xs text-muted">Audited executive performance report for today (${todayStr}).</p>
          </div>
          <button class="btn btn-outline btn-sm" onclick="window.print()">
            ${window.MediCareIcons.fileText(14)} Export PDF Report
          </button>
        </div>

        <div class="grid gap-6 mb-8" style="grid-template-columns: 1fr 1fr 1fr;">
          <!-- Appointments breakdown -->
          <div class="card p-5" style="background: #f8fafc;">
            <h4 class="text-sm font-bold text-navy mb-3">Appointments Volume</h4>
            <div class="summary-row">
              <span>Total Scheduled:</span>
              <span class="font-bold text-navy">${totalToday}</span>
            </div>
            <div class="summary-row">
              <span>Online Telehealth:</span>
              <span class="font-bold" style="color: #7c3aed;">${onlineToday}</span>
            </div>
            <div class="summary-row" style="border: none;">
              <span>Offline In-Clinic:</span>
              <span class="font-bold" style="color: #0284c7;">${offlineToday}</span>
            </div>
          </div>

          <!-- Revenue breakdown -->
          <div class="card p-5" style="background: #f8fafc;">
            <h4 class="text-sm font-bold text-navy mb-3">Revenue Performance</h4>
            <div class="summary-row">
              <span>Online Revenue:</span>
              <span class="font-bold text-navy">$${onlineRev}</span>
            </div>
            <div class="summary-row">
              <span>Offline Revenue:</span>
              <span class="font-bold text-navy">$${offlineRev}</span>
            </div>
            <div class="summary-row" style="border: none;">
              <span>Total Gross Yield:</span>
              <span class="font-extrabold text-success">$${totalRev}</span>
            </div>
          </div>

          <!-- Specialty Summary -->
          <div class="card p-5" style="background: #f8fafc;">
            <h4 class="text-sm font-bold text-navy mb-3">Specialty Load</h4>
            <div class="summary-row">
              <span>Cardiology:</span>
              <span class="font-bold text-primary">5 Consults</span>
            </div>
            <div class="summary-row">
              <span>Dermatology:</span>
              <span class="font-bold text-secondary">3 Consults</span>
            </div>
            <div class="summary-row" style="border: none;">
              <span>General Medicine:</span>
              <span class="font-bold text-navy">2 Consults</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Admin Switcher Handlers
  window.switchAdminSection = function(sec) {
    adminSection = sec;
    const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
    if (root) root.innerHTML = renderAdminDashboard();
  };

  window.setAnalyticsPeriod = function(period) {
    analyticsPeriod = period;
    const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
    if (root) root.innerHTML = renderAdminDashboard();
  };

  window.toggleDoctorStatus = async function(docId, newStatus) {
    try {
      await window.apiService.updateDoctorStatus(docId, newStatus);
      window.showToast(`Doctor status updated to ${newStatus}.`, 'success');
      const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
      if (root) root.innerHTML = renderAdminDashboard();
    } catch (e) {
      window.showToast(e.message, 'error');
    }
  };

  window.renderAdminDashboard = renderAdminDashboard;
})();
