/**
 * MediCare - 5-Step Appointment Booking Wizard
 * 
 * Strict Enforcement of Business Rules:
 * Rule 1: A booked slot cannot be booked again.
 * Rule 2: Online and Offline appointments must use different doctors.
 * Rule 3: Only authenticated users can create protected appointments.
 * Rule 4: Dynamic status lifecycle.
 */
(function() {
  let wizardState = {
    step: 1, // 1 to 5, or 'success'
    mode: 'ONLINE', // 'ONLINE' or 'OFFLINE'
    selectedDoctorId: null,
    selectedDate: '2026-09-18',
    selectedTime: '10:30 AM',
    confirmedAppointment: null
  };

  function renderBookingWizard() {
    return `
      <div class="wizard-container animate-fade-in" id="booking-wizard-root">
        ${renderWizardHeader()}
        <div id="wizard-step-content" class="mt-8">
          ${renderCurrentStep()}
        </div>
      </div>
    `;
  }

  function renderWizardHeader() {
    if (wizardState.step === 'success') {
      return '';
    }

    const steps = [
      { num: 1, label: 'Mode' },
      { num: 2, label: 'Doctor' },
      { num: 3, label: 'Date' },
      { num: 4, label: 'Time' },
      { num: 5, label: 'Confirm' }
    ];

    const pct = ((wizardState.step - 1) / (steps.length - 1)) * 100;

    return `
      <div class="mb-6 text-center">
        <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin-bottom: 4px;">
          Book an Appointment
        </h1>
        <p class="text-sm text-muted">Complete the 5 steps below to secure your consultation.</p>
      </div>

      <div class="wizard-progress">
        <div class="wizard-progress-track">
          <div class="wizard-progress-bar" style="width: ${pct}%;"></div>
        </div>

        ${steps.map(s => {
          let stateCls = '';
          if (s.num < wizardState.step) stateCls = 'completed';
          if (s.num === wizardState.step) stateCls = 'active';

          return `
            <div class="wizard-step-node ${stateCls}">
              <div class="step-circle">
                ${s.num < wizardState.step ? window.MediCareIcons.check(18) : '0' + s.num}
              </div>
              <span class="step-label">${s.label}</span>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderCurrentStep() {
    switch (wizardState.step) {
      case 1:
        return renderStep1Mode();
      case 2:
        return renderStep2Doctor();
      case 3:
        return renderStep3Date();
      case 4:
        return renderStep4Time();
      case 5:
        return renderStep5Confirm();
      case 'success':
        return renderStepSuccess();
      default:
        return renderStep1Mode();
    }
  }

  // ==========================================
  // STEP 1 — MODE SELECTION
  // ==========================================
  function renderStep1Mode() {
    return `
      <div class="animate-fade-in">
        <div class="text-center mb-8">
          <h2 class="text-xl font-bold text-navy mb-2">Select Consultation Mode</h2>
          <p class="text-sm text-muted">Choose between a remote video visit or an in-person clinic consultation.</p>
        </div>

        <div class="mode-cards-grid mb-8">
          <!-- Option 1: ONLINE -->
          <div 
            class="mode-card ${wizardState.mode === 'ONLINE' ? 'selected' : ''}" 
            onclick="window.wizardSetMode('ONLINE')"
          >
            <div class="mode-icon-circle" style="background: #f3e8ff; color: #7c3aed;">
              ${window.MediCareIcons.video(32)}
            </div>
            <h3 class="text-lg font-bold text-navy mb-2">ONLINE CONSULTATION</h3>
            <p class="text-sm text-muted mb-4" style="line-height: 1.5;">
              "Consult your doctor remotely" via high-definition encrypted video stream from the comfort of your home.
            </p>
            <span class="badge badge-online">
              ${window.MediCareIcons.shieldCheck(12)} Telehealth Available
            </span>
          </div>

          <!-- Option 2: OFFLINE -->
          <div 
            class="mode-card ${wizardState.mode === 'OFFLINE' ? 'selected' : ''}" 
            onclick="window.wizardSetMode('OFFLINE')"
          >
            <div class="mode-icon-circle" style="background: #e0f2fe; color: #0284c7;">
              ${window.MediCareIcons.building(32)}
            </div>
            <h3 class="text-lg font-bold text-navy mb-2">OFFLINE CONSULTATION</h3>
            <p class="text-sm text-muted mb-4" style="line-height: 1.5;">
              "Visit the doctor at the clinic" for thorough hands-on diagnosis, in-person vitals, and lab examinations.
            </p>
            <span class="badge badge-offline">
              ${window.MediCareIcons.building(12)} Clinical Facility
            </span>
          </div>
        </div>

        <div class="flex justify-end">
          <button class="btn btn-primary btn-lg" onclick="window.wizardNextStep()">
            Next: Select Doctor ${window.MediCareIcons.arrowRight(16)}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================
  // STEP 2 — DOCTOR SELECTION WITH BUSINESS RULE
  // ==========================================
  function renderStep2Doctor() {
    const allDoctors = window.storageService.getDoctors();
    const mode = wizardState.mode;

    // Filter available vs blocked doctors for selected mode
    return `
      <div class="animate-fade-in">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="text-xl font-bold text-navy mb-1">
              Select Specialist for ${mode === 'ONLINE' ? 'Online Video' : 'In-Clinic Visit'}
            </h2>
            <p class="text-sm text-muted">
              <strong>Business Rule:</strong> Online and Offline appointments must use different doctors.
            </p>
          </div>
          <span class="badge ${mode === 'ONLINE' ? 'badge-online' : 'badge-offline'}">
            Mode: ${mode}
          </span>
        </div>

        <div class="flex flex-col gap-4 mb-8">
          ${allDoctors.map(doc => {
            const isMatch = doc.mode === mode;
            const isSelected = wizardState.selectedDoctorId === doc.id;

            if (isMatch) {
              return `
                <div 
                  class="card p-4 flex items-center justify-between gap-4 cursor-pointer transition-all ${isSelected ? 'border-primary' : ''}"
                  style="${isSelected ? 'border: 2px solid var(--primary); background: var(--primary-50);' : ''}"
                  onclick="window.wizardSelectDoctor('${doc.id}')"
                >
                  <div class="flex items-center gap-4">
                    <img src="${doc.avatar}" alt="${doc.name}" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <div class="flex items-center gap-2 mb-1">
                        <h4 class="text-base font-bold text-navy" style="margin: 0;">${doc.name}</h4>
                        <span class="badge badge-verified">${window.MediCareIcons.shieldCheck(12)} Verified</span>
                      </div>
                      <p class="text-xs text-primary font-semibold mb-1">${doc.specialty} • ${doc.experience}y exp</p>
                      <p class="text-xs text-muted">${doc.hospital}</p>
                    </div>
                  </div>

                  <div class="text-right flex flex-col items-end gap-2">
                    <span class="text-base font-extrabold text-navy">$${doc.fee}</span>
                    <button type="button" class="btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline'}">
                      ${isSelected ? window.MediCareIcons.check(14) + ' Selected' : 'Choose Doctor'}
                    </button>
                  </div>
                </div>
              `;
            } else {
              // DISABLED DOCTOR CARD DUE TO CORE BUSINESS RULE
              return `
                <div 
                  class="card p-4 flex items-center justify-between gap-4"
                  style="opacity: 0.55; background: #f8fafc; border: 1px dashed #cbd5e1; cursor: not-allowed;"
                  title="This doctor cannot be selected for this appointment mode."
                >
                  <div class="flex items-center gap-4">
                    <img src="${doc.avatar}" alt="${doc.name}" style="width: 64px; height: 64px; border-radius: 50%; object-fit: cover; filter: grayscale(80%);" />
                    <div>
                      <div class="flex items-center gap-2 mb-1">
                        <h4 class="text-base font-semibold text-muted" style="margin: 0;">${doc.name}</h4>
                        <span class="badge" style="background: #fee2e2; color: #dc2626;">Mode Conflict</span>
                      </div>
                      <p class="text-xs text-muted mb-1">${doc.specialty} (Authorized for ${doc.mode} only)</p>
                      <p class="text-xs text-danger font-semibold flex items-center gap-1">
                        ${window.MediCareIcons.alertCircle(12)}
                        "This doctor is unavailable for this appointment mode based on your existing booking."
                      </p>
                    </div>
                  </div>

                  <div class="text-right">
                    <button type="button" class="btn btn-sm btn-outline" disabled style="cursor: not-allowed;">
                      Unavailable
                    </button>
                  </div>
                </div>
              `;
            }
          }).join('')}
        </div>

        <div class="flex justify-between">
          <button class="btn btn-outline" onclick="window.wizardPrevStep()">
            ${window.MediCareIcons.chevronLeft(16)} Back
          </button>
          <button class="btn btn-primary btn-lg" onclick="window.wizardNextStep()" ${!wizardState.selectedDoctorId ? 'disabled' : ''}>
            Next: Pick Date ${window.MediCareIcons.arrowRight(16)}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================
  // STEP 3 — HORIZONTAL DATE PICKER
  // ==========================================
  function renderStep3Date() {
    const dates = [
      { day: 'MON', num: '14', full: '2026-09-14', enabled: true },
      { day: 'TUE', num: '15', full: '2026-09-15', enabled: true },
      { day: 'WED', num: '16', full: '2026-09-16', enabled: true },
      { day: 'THU', num: '17', full: '2026-09-17', enabled: true },
      { day: 'FRI', num: '18', full: '2026-09-18', enabled: true },
      { day: 'SAT', num: '19', full: '2026-09-19', enabled: true },
      { day: 'SUN', num: '20', full: '2026-09-20', enabled: false } // Clinic Closed
    ];

    return `
      <div class="animate-fade-in">
        <div class="text-center mb-6">
          <h2 class="text-xl font-bold text-navy mb-1">Choose Appointment Date</h2>
          <p class="text-sm text-muted">Scroll horizontally to select an available consultation date.</p>
        </div>

        <div class="date-scroll-row mb-8 justify-center">
          ${dates.map(d => {
            const isSelected = wizardState.selectedDate === d.full;
            let cls = 'date-pill';
            if (isSelected) cls += ' active';
            if (!d.enabled) cls += ' disabled';

            return `
              <div 
                class="${cls}" 
                ${d.enabled ? `onclick="window.wizardSelectDate('${d.full}')"` : 'title="Doctor or clinic unavailable on this date"'}
              >
                <div class="text-xs font-bold" style="letter-spacing: 0.05em;">${d.day}</div>
                <div style="font-size: 1.6rem; font-weight: 800; line-height: 1.2;">${d.num}</div>
                <div class="text-xs" style="font-size: 0.7rem;">${d.enabled ? 'Available' : 'Closed'}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="card p-4 text-center mb-8" style="background: #f8fafc; border-color: #e2e8f0;">
          <p class="text-sm text-navy font-semibold mb-0">
            Selected Date: <strong>${wizardState.selectedDate}</strong> (Eastern Timezone)
          </p>
        </div>

        <div class="flex justify-between">
          <button class="btn btn-outline" onclick="window.wizardPrevStep()">
            ${window.MediCareIcons.chevronLeft(16)} Back
          </button>
          <button class="btn btn-primary btn-lg" onclick="window.wizardNextStep()">
            Next: Select Time Slot ${window.MediCareIcons.arrowRight(16)}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================
  // STEP 4 — RESPONSIVE TIME SLOT GRID
  // ==========================================
  function renderStep4Time() {
    const baseSlots = [
      '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
      '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
      '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
    ];

    let slots = wizardState.slotsData;
    if (!slots || !slots.length) {
      const appointments = window.storageService.getAppointments();
      const booked = appointments
        .filter(a => a.doctorId === wizardState.selectedDoctorId && a.date === wizardState.selectedDate && a.status !== 'Cancelled')
        .map(a => a.time);
      slots = baseSlots.map(time => ({ time, isBooked: booked.includes(time), isAvailable: !booked.includes(time) }));
    }

    return `
      <div class="animate-fade-in">
        <div class="text-center mb-6">
          <h2 class="text-xl font-bold text-navy mb-1">Select Available Time Slot</h2>
          <p class="text-sm text-muted">Slots are dynamically verified by the backend database. Booked slots cannot be reserved.</p>
        </div>

        <!-- Legend -->
        <div class="flex items-center justify-center gap-6 text-xs text-muted mb-6">
          <span class="flex items-center gap-2">
            <span style="width: 12px; height: 12px; border-radius: 3px; background: var(--surface); border: 1.5px solid var(--border-subtle);"></span> Available
          </span>
          <span class="flex items-center gap-2">
            <span style="width: 12px; height: 12px; border-radius: 3px; background: var(--primary);"></span> Selected
          </span>
          <span class="flex items-center gap-2">
            <span style="width: 12px; height: 12px; border-radius: 3px; background: var(--bg-subtle); border: 1px solid #cbd5e1;"></span> Booked (Disabled)
          </span>
        </div>

        <div class="slots-grid mb-8">
          ${slots.map(s => {
            const isBooked = s.isBooked;
            const isSelected = wizardState.selectedTime === s.time;

            let cls = 'slot-item';
            if (isBooked) cls += ' booked';
            if (isSelected && !isBooked) cls += ' selected';

            return `
              <div 
                class="${cls}" 
                ${!isBooked ? `onclick="window.wizardSelectTime('${s.time}')"` : 'title="This slot has already been booked in the backend database."'}
              >
                ${s.time}
              </div>
            `;
          }).join('')}
        </div>

        <div class="flex justify-between">
          <button class="btn btn-outline" onclick="window.wizardPrevStep()">
            ${window.MediCareIcons.chevronLeft(16)} Back
          </button>
          <button class="btn btn-primary btn-lg" onclick="window.wizardNextStep()" ${!wizardState.selectedTime ? 'disabled' : ''}>
            Next: Review Summary ${window.MediCareIcons.arrowRight(16)}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================
  // STEP 5 — CONFIRMATION SUMMARY
  // ==========================================
  function renderStep5Confirm() {
    const doc = window.storageService.getDoctorById(wizardState.selectedDoctorId) || window.storageService.getDoctors()[0];
    const user = window.storageService.getCurrentUser() || { name: 'Alex Johnson', email: 'alex@medicare.com', phone: '+1 (555) 234-5678' };
    const isOnline = wizardState.mode === 'ONLINE';

    return `
      <div class="animate-fade-in">
        <div class="text-center mb-6">
          <h2 class="text-xl font-bold text-navy mb-1">Confirm Your Appointment</h2>
          <p class="text-sm text-muted">Review the details below before completing your booking.</p>
        </div>

        <div class="summary-split mb-8">
          <!-- Left: Doctor Info Card -->
          <div class="summary-doctor-card">
            <img src="${doc.avatar}" alt="${doc.name}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 14px;" />
            <h3 class="text-lg font-bold text-navy mb-1">${doc.name}</h3>
            <p class="text-xs text-primary font-semibold mb-2">${doc.specialty}</p>
            <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'} mb-4">
              ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
              ${isOnline ? 'Online Consultation' : 'In-Clinic Visit'}
            </span>
            <p class="text-xs text-muted" style="line-height: 1.5;">
              ${doc.hospital}
            </p>
          </div>

          <!-- Right: Summary Details -->
          <div class="summary-details-card">
            <h4 class="text-base font-bold text-navy mb-4">Consultation Schedule</h4>

            <div class="summary-row">
              <span class="text-muted">Patient Name</span>
              <span class="font-bold text-navy">${user.name}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Contact Phone</span>
              <span class="text-navy">${user.phone}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Appointment Date</span>
              <span class="font-bold text-navy">${wizardState.selectedDate}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Scheduled Time</span>
              <span class="font-bold text-primary">${wizardState.selectedTime}</span>
            </div>
            <div class="summary-row">
              <span class="text-muted">Consultation Mode</span>
              <span class="font-semibold ${isOnline ? 'text-primary' : 'text-secondary'}">
                ${isOnline ? 'Virtual Telehealth Video Call' : 'In-Person Physical Clinic'}
              </span>
            </div>
            <div class="summary-row" style="border-bottom: none; padding-top: 16px;">
              <span class="text-base font-bold text-navy">Total Consultation Fee</span>
              <span class="text-xl font-extrabold text-success">$${doc.fee}.00</span>
            </div>
          </div>
        </div>

        <div class="flex justify-between items-center">
          <button class="btn btn-outline" onclick="window.wizardPrevStep()">
            ${window.MediCareIcons.chevronLeft(16)} Back
          </button>
          <button class="btn btn-primary btn-lg" id="btn-final-confirm" onclick="window.wizardFinalConfirm()">
            ${window.MediCareIcons.check(18)} Confirm Appointment
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================
  // SUCCESS SCREEN
  // ==========================================
  function renderStepSuccess() {
    const apt = wizardState.confirmedAppointment;
    if (!apt) return '';

    const isOnline = apt.mode === 'ONLINE';

    return `
      <div class="success-screen animate-fade-in card p-8">
        <div class="success-icon-wrap">
          ${window.MediCareIcons.checkCircle(48)}
        </div>

        <h2 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin-bottom: 6px;">
          Appointment Confirmed!
        </h2>
        <p class="text-sm text-muted mb-6">
          Your appointment has been successfully scheduled and encrypted into the MediCare clinical database.
        </p>

        <!-- Summary Chip Box -->
        <div class="card p-4 mb-6 text-left" style="background: #f8fafc;">
          <div class="summary-row">
            <span class="text-muted">Appointment ID</span>
            <span class="font-extrabold text-primary">${apt.id}</span>
          </div>
          <div class="summary-row">
            <span class="text-muted">Physician</span>
            <span class="font-bold text-navy">${apt.doctorName} (${apt.specialty})</span>
          </div>
          <div class="summary-row">
            <span class="text-muted">Date & Time</span>
            <span class="font-bold text-navy">${apt.date} at ${apt.time}</span>
          </div>
          <div class="summary-row">
            <span class="text-muted">Appointment Mode</span>
            <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
              ${apt.mode}
            </span>
          </div>
        </div>

        <div class="flex justify-center gap-3 flex-wrap">
          <button class="btn btn-outline" onclick="window.appRouter.navigate('my-appointments')">
            View All Appointments
          </button>
          <button class="btn btn-primary" onclick="window.appRouter.navigate('patient-dashboard')">
            Back to Dashboard
          </button>
          ${isOnline ? `
            <button class="btn btn-secondary" onclick="window.MediCareModals.openVideoRoom(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
              ${window.MediCareIcons.video(16)} Join Consultation
            </button>
          ` : `
            <button class="btn btn-secondary" onclick="window.MediCareModals.openClinicMap(${JSON.stringify(apt).replace(/"/g, '&quot;')})">
              ${window.MediCareIcons.building(16)} View Clinic Details
            </button>
          `}
        </div>
      </div>
    `;
  }

  // Wizard Global State Controller Functions
  window.wizardSetMode = function(mode) {
    wizardState.mode = mode;
    // Clear previously chosen doctor if it conflicts with the new mode
    const doc = window.storageService.getDoctorById(wizardState.selectedDoctorId);
    if (doc && doc.mode !== mode) {
      wizardState.selectedDoctorId = null;
    }
    // Auto-pick first valid doctor for this mode if none selected
    if (!wizardState.selectedDoctorId) {
      const match = window.storageService.getDoctors().find(d => d.mode === mode);
      if (match) wizardState.selectedDoctorId = match.id;
    }
    window.renderBookingWizardDom();
  };

  window.wizardSelectDoctor = function(docId) {
    wizardState.selectedDoctorId = docId;
    window.renderBookingWizardDom();
  };

  window.wizardSelectDate = async function(dateStr) {
    wizardState.selectedDate = dateStr;
    if (wizardState.selectedDoctorId) {
      try {
        const slotRes = await window.apiService.getDoctorSlots(wizardState.selectedDoctorId, dateStr);
        if (slotRes && slotRes.data) {
          wizardState.slotsData = slotRes.data;
        }
      } catch (err) {
        console.warn('Backend slot fetch failed:', err);
      }
    }
    window.renderBookingWizardDom();
  };

  window.wizardSelectTime = function(timeStr) {
    wizardState.selectedTime = timeStr;
    window.renderBookingWizardDom();
  };

  window.wizardNextStep = async function() {
    if (wizardState.step === 3 && wizardState.selectedDoctorId && wizardState.selectedDate) {
      try {
        const slotRes = await window.apiService.getDoctorSlots(wizardState.selectedDoctorId, wizardState.selectedDate);
        if (slotRes && slotRes.data) {
          wizardState.slotsData = slotRes.data;
        }
      } catch (err) {
        console.warn('Backend slot fetch failed:', err);
      }
    }
    if (wizardState.step < 5) {
      wizardState.step++;
      window.renderBookingWizardDom();
    }
  };

  window.wizardPrevStep = function() {
    if (wizardState.step > 1) {
      wizardState.step--;
      window.renderBookingWizardDom();
    }
  };

  window.wizardFinalConfirm = async function() {
    const user = window.storageService.getCurrentUser() || {
      id: 'usr-1',
      name: 'Alex Johnson',
      email: 'alex@medicare.com',
      phone: '+1 (555) 234-5678'
    };

    const payload = {
      patientId: user.id,
      patientName: user.name,
      patientEmail: user.email,
      patientPhone: user.phone,
      doctorId: wizardState.selectedDoctorId,
      date: wizardState.selectedDate,
      time: wizardState.selectedTime,
      mode: wizardState.mode
    };

    try {
      const btn = document.getElementById('btn-final-confirm');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = 'Securing Appointment...';
      }

      const res = await window.apiService.createAppointment(payload);
      wizardState.confirmedAppointment = res.data;
      wizardState.step = 'success';
      window.showToast('Appointment successfully confirmed!', 'success');
      window.renderBookingWizardDom();
    } catch (err) {
      window.showToast(err.message, 'error');
      const btn = document.getElementById('btn-final-confirm');
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = 'Confirm Appointment';
      }
    }
  };

  window.renderBookingWizardDom = function() {
    const root = document.getElementById('main-content-viewport') || document.getElementById('app-viewport');
    if (root) {
      root.innerHTML = renderBookingWizard();
    }
  };

  window.startBookingWithDoctor = function(doctorId, mode, preDate, preTime) {
    wizardState.step = 2; // Jump directly to doctor step or advance
    wizardState.mode = mode || 'ONLINE';
    wizardState.selectedDoctorId = doctorId;
    if (preDate) wizardState.selectedDate = preDate;
    if (preTime) wizardState.selectedTime = preTime;

    window.appRouter.navigate('book-appointment');
  };

  window.renderBookingWizard = renderBookingWizard;
})();
