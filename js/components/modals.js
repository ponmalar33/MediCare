/**
 * MediCare - Interactive Modals (Telehealth Video Room, Clinic Map, Details, Status Updates)
 */
(function() {
  class Modals {
    // 1. Telehealth Video Room Simulation
    static openVideoRoom(appointment) {
      const existing = document.getElementById('modal-video-room');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.id = 'modal-video-room';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-container modal-lg" style="max-width: 920px; background: #0b1120; border-color: #1e293b;">
          <div class="modal-header" style="background: #0f172a; border-color: #1e293b; color: #ffffff;">
            <div class="flex items-center gap-3">
              <span style="width: 10px; height: 10px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 8px #22c55e;"></span>
              <div>
                <h4 style="color: #ffffff; font-size: 1.1rem; margin: 0;">Live Telehealth Consultation</h4>
                <p style="color: #94a3b8; font-size: 0.8rem; margin: 0;">${appointment.doctorName} • ${appointment.specialty} • ID: ${appointment.id}</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span class="badge" style="background: rgba(13, 148, 136, 0.2); color: #2dd4bf; border: 1px solid rgba(45, 212, 191, 0.3);">
                ${window.MediCareIcons.shieldCheck(14)} 256-Bit Encrypted
              </span>
              <button class="btn-icon" style="background: #1e293b; border-color: #334155; color: #cbd5e1;" onclick="document.getElementById('modal-video-room').remove()">
                ${window.MediCareIcons.x(18)}
              </button>
            </div>
          </div>

          <div class="modal-body p-0" style="background: #090d16; padding: 0;">
            <div class="video-room" style="height: 480px; position: relative;">
              <!-- Main Video Stream (Doctor) -->
              <div class="video-screen-main" style="position: relative; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                <img 
                  src="${appointment.doctorAvatar || 'assets/images/hero.jpg'}" 
                  alt="Doctor Stream" 
                  style="width: 100%; height: 100%; object-fit: cover; filter: brightness(0.9);"
                />
                <div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,23,42,0.4) 0%, transparent 40%, rgba(9,13,22,0.8) 100%); pointer-events: none;"></div>
                
                <!-- Doctor Name Tag -->
                <div style="position: absolute; bottom: 20px; left: 24px; display: flex; align-items: center; gap: 10px; background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(8px); padding: 8px 16px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.15);">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: #22c55e;"></span>
                  <span style="font-weight: 600; font-size: 0.875rem; color: #ffffff;">${appointment.doctorName} (Active)</span>
                </div>

                <!-- Call Duration Timer -->
                <div style="position: absolute; top: 20px; left: 24px; background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(8px); padding: 6px 14px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.15); font-family: monospace; font-size: 0.85rem; color: #ffffff;">
                  <span id="call-timer">00:08:42</span>
                </div>

                <!-- Picture-in-Picture Local Camera (Patient) -->
                <div class="video-pip-preview">
                  <div style="width: 100%; height: 100%; background: #1e293b; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #cbd5e1;">
                    <div style="width: 36px; height: 36px; border-radius: 50%; background: #0f4c81; color: #ffffff; display: flex; align-items: center; justify-content: center; font-weight: 700; margin-bottom: 4px;">
                      AJ
                    </div>
                    <span style="font-size: 0.7rem; font-weight: 600;">You (Patient)</span>
                  </div>
                </div>
              </div>

              <!-- Media Control Toolbar -->
              <div class="video-controls-bar">
                <button class="video-btn" title="Toggle Microphone" id="btn-toggle-mic" onclick="this.classList.toggle('danger')">
                  ${window.MediCareIcons.mic(20)}
                </button>
                <button class="video-btn" title="Toggle Video Camera" id="btn-toggle-cam" onclick="this.classList.toggle('danger')">
                  ${window.MediCareIcons.video(20)}
                </button>
                <button class="video-btn" title="Open Clinical Chat" onclick="alert('In-Consultation Chat: Dr. Wilson: Hello Alex, how is your blood pressure trend this week?')">
                  ${window.MediCareIcons.messageSquare(20)}
                </button>
                <button class="video-btn danger" title="End Consultation" onclick="document.getElementById('modal-video-room').remove()">
                  ${window.MediCareIcons.phoneOff(20)}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 2. Clinic Map & Directions Modal (For Offline Appointments)
    static openClinicMap(appointment) {
      const existing = document.getElementById('modal-clinic-map');
      if (existing) existing.remove();

      const modal = document.createElement('div');
      modal.id = 'modal-clinic-map';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-container" style="max-width: 620px;">
          <div class="modal-header">
            <div class="flex items-center gap-3">
              <div class="badge-offline p-2 rounded-lg" style="display: flex;">
                ${window.MediCareIcons.building(22)}
              </div>
              <div>
                <h4 style="margin: 0; font-size: 1.15rem;">Clinic Visit & Directions</h4>
                <p class="text-xs text-muted" style="margin: 0;">Appointment #${appointment.id} • ${appointment.doctorName}</p>
              </div>
            </div>
            <button class="btn-icon" onclick="document.getElementById('modal-clinic-map').remove()">
              ${window.MediCareIcons.x(18)}
            </button>
          </div>

          <div class="modal-body">
            <!-- Simulated Satellite / Street Map -->
            <div class="clinic-map-box">
              <div style="position: absolute; inset: 0; background: url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800') center/cover; filter: contrast(0.9) brightness(0.95);"></div>
              <div style="position: absolute; inset: 0; background: rgba(15, 76, 129, 0.25);"></div>
              <div style="position: relative; z-index: 10; background: #ffffff; padding: 8px 14px; border-radius: 9999px; box-shadow: var(--shadow-lg); display: flex; align-items: center; gap: 8px;">
                <span style="color: #dc2626;">${window.MediCareIcons.mapPin(18)}</span>
                <span class="text-xs font-bold" style="color: #0f172a;">${appointment.doctorName}'s Clinic</span>
              </div>
            </div>

            <div class="card p-4 mb-4" style="background: #f8fafc; border-color: #e2e8f0;">
              <h5 class="font-bold text-sm text-navy mb-2 flex items-center gap-2">
                ${window.MediCareIcons.mapPin(16)} Facility Location
              </h5>
              <p class="text-sm font-semibold text-dark mb-1">
                ${appointment.clinicAddress || 'Metropolitan Health Center, New York'}
              </p>
              <p class="text-xs text-muted">
                Room / Suite: <strong>${appointment.roomNo || 'Suite 402, 4th Floor, Pavilion A'}</strong>
              </p>
            </div>

            <div class="clinic-directions-list">
              <div class="clinic-dir-item">
                <div class="timeline-num" style="width: 28px; height: 28px; font-size: 0.8rem; margin: 0; flex-shrink: 0;">1</div>
                <div>
                  <h6 class="font-semibold text-sm text-navy">Check-In Arrival</h6>
                  <p class="text-xs text-muted">Please arrive 15 minutes before ${appointment.time} to complete vital signs.</p>
                </div>
              </div>
              <div class="clinic-dir-item">
                <div class="timeline-num" style="width: 28px; height: 28px; font-size: 0.8rem; margin: 0; flex-shrink: 0; background: #0d9488;">2</div>
                <div>
                  <h6 class="font-semibold text-sm text-navy">Complimentary Parking</h6>
                  <p class="text-xs text-muted">Underground Visitor Parking Lot B. Validate your parking ticket at the front desk.</p>
                </div>
              </div>
              <div class="clinic-dir-item">
                <div class="timeline-num" style="width: 28px; height: 28px; font-size: 0.8rem; margin: 0; flex-shrink: 0; background: #7c3aed;">3</div>
                <div>
                  <h6 class="font-semibold text-sm text-navy">Contact Front Desk</h6>
                  <p class="text-xs text-muted">Direct Clinic Line: +1 (555) 443-8910</p>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button class="btn btn-outline" onclick="document.getElementById('modal-clinic-map').remove()">Close</button>
            <button class="btn btn-primary" onclick="alert('Map coordinates copied to clipboard! Navigation route ready.')">
              Get GPS Directions
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }

    // 3. Appointment Details Modal
    static openAppointmentDetails(appointment) {
      const existing = document.getElementById('modal-apt-details');
      if (existing) existing.remove();

      const isOnline = appointment.mode === 'ONLINE';
      const statusClass = `badge-${appointment.status.toLowerCase().replace(/[^a-z]/g, '')}`;

      const modal = document.createElement('div');
      modal.id = 'modal-apt-details';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-container" style="max-width: 600px;">
          <div class="modal-header">
            <div>
              <span class="badge ${statusClass} mb-1">${appointment.status}</span>
              <h4 style="margin: 0;">Appointment Summary</h4>
            </div>
            <button class="btn-icon" onclick="document.getElementById('modal-apt-details').remove()">
              ${window.MediCareIcons.x(18)}
            </button>
          </div>

          <div class="modal-body">
            <!-- Doctor Card Banner -->
            <div class="flex items-center gap-4 p-4 rounded-xl mb-4" style="background: #f8fafc; border: 1px solid #e2e8f0;">
              <img src="${appointment.doctorAvatar || 'assets/images/hero.jpg'}" alt="${appointment.doctorName}" style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover;" />
              <div>
                <h4 class="text-base font-bold text-navy" style="margin: 0;">${appointment.doctorName}</h4>
                <p class="text-xs text-primary font-semibold" style="margin: 2px 0;">${appointment.specialty}</p>
                <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                  ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
                  ${isOnline ? 'Online Consultation' : 'In-Clinic Appointment'}
                </span>
              </div>
            </div>

            <!-- Detail rows -->
            <div class="summary-row">
              <span class="text-muted">Appointment Reference</span>
              <span class="font-bold text-navy">${appointment.id}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Patient Name</span>
              <span class="font-semibold text-navy">${appointment.patientName}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Scheduled Date</span>
              <span class="font-semibold text-navy">${appointment.date}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Scheduled Time</span>
              <span class="font-semibold text-navy">${appointment.time}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Consultation Mode</span>
              <span class="font-semibold ${isOnline ? 'text-primary' : 'text-secondary'}">
                ${isOnline ? 'Telehealth Video Call' : 'In-Person Physical Visit'}
              </span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Consultation Fee</span>
              <span class="font-bold text-success">$${appointment.fee}.00 (Paid / Verified)</span>
            </div>

            ${appointment.clinicAddress ? `
              <div class="p-3 rounded-lg mt-3" style="background: #e0f2fe; border: 1px solid #bae6fd;">
                <span class="text-xs font-bold text-primary block mb-1">Clinic Address:</span>
                <p class="text-xs text-navy font-medium" style="margin: 0;">${appointment.clinicAddress}</p>
              </div>
            ` : ''}

            ${appointment.notes ? `
              <div class="mt-3 p-3 rounded-lg" style="background: #f1f5f9;">
                <span class="text-xs font-bold text-muted block mb-1">Consultation Clinical Notes:</span>
                <p class="text-xs text-muted" style="margin: 0;">${appointment.notes}</p>
              </div>
            ` : ''}
          </div>

          <div class="modal-footer">
            <button class="btn btn-outline" onclick="window.print()">Print Receipt</button>
            ${isOnline && appointment.status === 'Upcoming' ? `
              <button class="btn btn-primary" onclick="document.getElementById('modal-apt-details').remove(); window.MediCareModals.openVideoRoom(${JSON.stringify(appointment).replace(/"/g, '&quot;')})">
                ${window.MediCareIcons.video(16)} Join Video Call
              </button>
            ` : ''}
            ${!isOnline && appointment.status === 'Upcoming' ? `
              <button class="btn btn-primary" onclick="document.getElementById('modal-apt-details').remove(); window.MediCareModals.openClinicMap(${JSON.stringify(appointment).replace(/"/g, '&quot;')})">
                ${window.MediCareIcons.building(16)} View Clinic Map
              </button>
            ` : ''}
          </div>
        </div>
      `;
      document.body.appendChild(modal);
    }
  }

  window.MediCareModals = Modals;
})();
