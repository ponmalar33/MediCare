/**
 * MediCare - Patient Portal Dashboard
 * Polished, aligned, responsive layout with defensive data extraction
 */
(function() {
  function renderPatientDashboard() {
    const user = (window.storageService && window.storageService.getCurrentUser()) || { name: 'Alex Johnson', id: 'usr-1' };
    const rawName = (user && user.name) ? user.name : 'Alex Johnson';
    const firstName = rawName.split(' ')[0] || 'Alex';

    const allAppointments = (window.storageService && window.storageService.getAppointments()) || [];
    const appointments = allAppointments.filter(a => a && (a.patientId === user.id || a.patientId === 'usr-1'));
    const doctors = (window.storageService && window.storageService.getDoctors()) || [];

    // Stats calculations
    const upcoming = appointments.filter(a => a.status === 'Upcoming');
    const completed = appointments.filter(a => a.status === 'Completed');
    const cancelled = appointments.filter(a => a.status === 'Cancelled');
    const total = appointments.length;

    // Featured upcoming appointment (first upcoming)
    const nextApt = upcoming[0] || {
      id: 'APT-84920',
      doctorName: 'Dr. Sarah Wilson',
      doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      specialty: 'Cardiology',
      date: 'September 18, 2026',
      time: '10:30 AM',
      mode: 'ONLINE',
      status: 'Upcoming',
      fee: 120
    };

    const isOnline = nextApt.mode === 'ONLINE';

    return `
      <div class="dashboard-container animate-fade-in">
        <!-- Page Header -->
        <div class="dashboard-header">
          <div class="dashboard-title-group">
            <h1 class="dashboard-title">
              Good morning, ${firstName} 👋
            </h1>
            <p class="dashboard-subtitle">Here is your verified care overview and telemedicine schedule for today.</p>
          </div>
          <div class="dashboard-action-buttons">
            <button class="btn btn-outline" onclick="window.appRouter.navigate('find-doctors')">
              ${window.MediCareIcons.search(16)} Find Doctors
            </button>
            <button class="btn btn-primary" onclick="window.appRouter.navigate('book-appointment')">
              ${window.MediCareIcons.calendar(16)} Book Appointment
            </button>
          </div>
        </div>

        <!-- Dashboard Statistics: 4 Balanced Premium Cards -->
        <div class="dashboard-stats-grid">
          <!-- Card 1: Upcoming -->
          <div class="stat-card-item stat-upcoming">
            <div class="stat-header-row">
              <span class="stat-label-text">Upcoming</span>
              <div class="stat-icon-wrapper" style="background: var(--info-light); color: var(--info);">
                ${window.MediCareIcons.calendar(18)}
              </div>
            </div>
            <div>
              <div class="stat-value-text">${upcoming.length}</div>
              <p class="stat-sub-text">
                <span class="text-info font-semibold">Active & Confirmed</span>
              </p>
            </div>
          </div>

          <!-- Card 2: Completed -->
          <div class="stat-card-item stat-completed">
            <div class="stat-header-row">
              <span class="stat-label-text">Completed</span>
              <div class="stat-icon-wrapper" style="background: var(--success-light); color: var(--success);">
                ${window.MediCareIcons.checkCircle(18)}
              </div>
            </div>
            <div>
              <div class="stat-value-text">${completed.length}</div>
              <p class="stat-sub-text">
                <span class="text-success font-semibold">History Recorded</span>
              </p>
            </div>
          </div>

          <!-- Card 3: Cancelled -->
          <div class="stat-card-item stat-cancelled">
            <div class="stat-header-row">
              <span class="stat-label-text">Cancelled</span>
              <div class="stat-icon-wrapper" style="background: var(--danger-light); color: var(--danger);">
                ${window.MediCareIcons.xCircle(18)}
              </div>
            </div>
            <div>
              <div class="stat-value-text">${cancelled.length}</div>
              <p class="stat-sub-text">
                <span class="text-danger font-semibold">Rescheduled</span>
              </p>
            </div>
          </div>

          <!-- Card 4: Total -->
          <div class="stat-card-item stat-total">
            <div class="stat-header-row">
              <span class="stat-label-text">Total Consultations</span>
              <div class="stat-icon-wrapper" style="background: var(--primary-light); color: var(--primary);">
                ${window.MediCareIcons.activity(18)}
              </div>
            </div>
            <div>
              <div class="stat-value-text">${total}</div>
              <p class="stat-sub-text">
                <span class="text-primary font-semibold">Lifetime Visits</span>
              </p>
            </div>
          </div>
        </div>

        <!-- Large Highlighted Upcoming Appointment Card -->
        <div class="dashboard-featured-card">
          <div class="dashboard-featured-header">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="badge badge-upcoming">
                ${window.MediCareIcons.clock(12)} Upcoming Appointment
              </span>
              <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
                ${isOnline ? 'Online Telehealth Video' : 'In-Clinic Physical Visit'}
              </span>
            </div>
            <span class="text-xs font-semibold text-muted font-mono">Ref: ${nextApt.id}</span>
          </div>

          <div class="dashboard-featured-body">
            <div class="dashboard-featured-inner">
              <!-- Doctor Info Left -->
              <div class="dashboard-doctor-meta">
                <img 
                  src="${nextApt.doctorAvatar || 'assets/images/doctor_elena.jpg'}" 
                  alt="${nextApt.doctorName}" 
                  onerror="this.onerror=null; this.src='assets/images/doctor_elena.jpg';"
                  class="dashboard-avatar-featured" 
                />
                <div>
                  <div class="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 class="text-xl font-bold text-navy" style="margin: 0;">${nextApt.doctorName}</h3>
                    <span class="badge badge-verified">
                      ${window.MediCareIcons.shieldCheck(12)} Verified Board Specialist
                    </span>
                  </div>
                  <p class="text-sm font-semibold text-primary mb-2">${nextApt.specialty}</p>
                  
                  <div class="flex items-center gap-4 text-xs text-muted flex-wrap">
                    <span class="flex items-center gap-1 text-navy font-semibold">
                      ${window.MediCareIcons.calendar(14)} ${nextApt.date}
                    </span>
                    <span class="flex items-center gap-1 text-navy font-semibold">
                      ${window.MediCareIcons.clock(14)} ${nextApt.time}
                    </span>
                    ${nextApt.fee ? `
                      <span class="flex items-center gap-1 font-bold text-success">
                        ${window.MediCareIcons.dollarSign(14)} $${nextApt.fee} (Verified)
                      </span>
                    ` : ''}
                  </div>
                </div>
              </div>

              <!-- Action CTAs Right -->
              <div class="flex items-center gap-3">
                <button class="btn btn-outline" onclick="window.viewAppointmentById('${nextApt.id}')">
                  View Details
                </button>
                ${isOnline ? `
                  <button class="btn btn-primary" onclick="window.joinConsultationById('${nextApt.id}')">
                    ${window.MediCareIcons.video(18)} Join Video Call
                  </button>
                ` : `
                  <button class="btn btn-primary" onclick="window.viewClinicById('${nextApt.id}')">
                    ${window.MediCareIcons.building(18)} View Clinic Map
                  </button>
                `}
              </div>
            </div>
          </div>
        </div>

        <!-- Recommended Doctors Section -->
        <div class="dashboard-doctors-section">
          <div class="dashboard-doctors-header">
            <div>
              <h3 class="text-lg font-bold text-navy" style="margin: 0;">Recommended Specialists for You</h3>
              <p class="text-xs text-muted mt-1" style="margin-bottom: 0;">Handpicked board-certified doctors available for immediate consultation.</p>
            </div>
            <button class="btn btn-ghost text-xs font-bold text-primary flex items-center gap-1" onclick="window.appRouter.navigate('find-doctors')">
              View All Doctors ${window.MediCareIcons.chevronRight(14)}
            </button>
          </div>

          <!-- Horizontal Cards Grid -->
          <div class="dashboard-doctors-grid">
            ${doctors.slice(0, 4).map(doc => {
              const isDocOnline = doc.mode === 'ONLINE';
              let docAvatar = doc.avatar || 'assets/images/doctor_elena.jpg';
              if (doc.id === 'doc-3' || docAvatar.includes('photo-1594824813689')) {
                docAvatar = 'assets/images/doctor_elena.jpg';
              }
              return `
                <div class="dashboard-doc-card">
                  <div>
                    <div class="flex items-start justify-between mb-3">
                      <img 
                        src="${docAvatar}" 
                        alt="${doc.name}" 
                        onerror="this.onerror=null; this.src='assets/images/doctor_elena.jpg';"
                        class="dashboard-doc-avatar"
                      />
                      <span class="badge ${isDocOnline ? 'badge-online' : 'badge-offline'}">
                        ${isDocOnline ? 'Online' : 'In-Clinic'}
                      </span>
                    </div>

                    <h4 class="text-sm font-bold text-navy mb-1" style="line-height: 1.3;">${doc.name}</h4>
                    <p class="text-xs text-primary font-semibold mb-3">${doc.specialty}</p>

                    <div class="flex items-center justify-between text-xs text-muted mb-4 pb-3" style="border-bottom: 1px solid var(--border-subtle);">
                      <span class="flex items-center gap-1 font-bold text-dark">
                        ${window.MediCareIcons.star(13)} ${doc.rating}
                      </span>
                      <span>${doc.experience}y exp</span>
                      <span class="font-bold text-navy">$${doc.fee}</span>
                    </div>
                  </div>

                  <button class="btn btn-outline-primary btn-sm w-full" style="margin-top: auto;" onclick="window.startBookingWithDoctor('${doc.id}', '${doc.mode}')">
                    Book Appointment
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Global appointment action bridges (clean & robust without JSON escaping in inline onclick)
  window.viewAppointmentById = function(aptId) {
    const apts = (window.storageService && window.storageService.getAppointments()) || [];
    let apt = apts.find(a => a.id === aptId);
    if (!apt) {
      apt = {
        id: aptId,
        doctorName: 'Dr. Sarah Wilson',
        doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
        specialty: 'Cardiology',
        date: 'September 18, 2026',
        time: '10:30 AM',
        mode: 'ONLINE',
        status: 'Upcoming',
        fee: 120,
        notes: 'Quarterly cardiovascular telemedicine checkup.'
      };
    }
    if (window.MediCareModals && window.MediCareModals.openAppointmentDetails) {
      window.MediCareModals.openAppointmentDetails(apt);
    }
  };

  window.joinConsultationById = function(aptId) {
    const apts = (window.storageService && window.storageService.getAppointments()) || [];
    let apt = apts.find(a => a.id === aptId);
    if (!apt) {
      apt = {
        id: aptId,
        doctorName: 'Dr. Sarah Wilson',
        doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
        specialty: 'Cardiology',
        mode: 'ONLINE',
        status: 'Upcoming'
      };
    }
    if (window.MediCareModals && window.MediCareModals.openVideoRoom) {
      window.MediCareModals.openVideoRoom(apt);
    }
  };

  window.viewClinicById = function(aptId) {
    const apts = (window.storageService && window.storageService.getAppointments()) || [];
    let apt = apts.find(a => a.id === aptId);
    if (!apt) {
      apt = {
        id: aptId,
        doctorName: 'Dr. Marcus Bennett',
        specialty: 'Cardiology',
        mode: 'OFFLINE',
        clinicAddress: 'Pavilion A, 4th Floor, Suite 402, New York, NY'
      };
    }
    if (window.MediCareModals && window.MediCareModals.openClinicMap) {
      window.MediCareModals.openClinicMap(apt);
    }
  };

  window.renderPatientDashboard = renderPatientDashboard;
})();
