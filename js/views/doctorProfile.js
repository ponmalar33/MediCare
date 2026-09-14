/**
 * MediCare - Doctor Profile & Live Slot Matrix View
 */
(function() {
  function renderDoctorProfilePage(doctorId) {
    const doc = window.storageService.getDoctorById(doctorId) || window.storageService.getDoctors()[0];
    const isOnline = doc.mode === 'ONLINE';

    return `
      <div class="animate-fade-in" id="doctor-profile-root" data-doctor-id="${doc.id}">
        <!-- Back Link -->
        <button class="btn btn-ghost btn-sm mb-4" onclick="window.appRouter.navigate('find-doctors')">
          ${window.MediCareIcons.chevronLeft(16)} Back to Doctors
        </button>

        <!-- Doctor Banner & Top Header -->
        <div class="card p-6 mb-8" style="background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);">
          <div class="flex items-start gap-6 flex-wrap">
            <img 
              src="${doc.avatar || 'assets/images/hero.jpg'}" 
              alt="${doc.name}" 
              onerror="this.onerror=null; this.src='assets/images/hero.jpg';"
              style="width: 140px; height: 140px; border-radius: var(--radius-xl); object-fit: cover; border: 4px solid #ffffff; box-shadow: var(--shadow-lg);" 
            />

            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin: 0;">${doc.name}</h1>
                <span class="badge badge-verified">
                  ${window.MediCareIcons.shieldCheck(14)} Verified
                </span>
                <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                  ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
                  ${isOnline ? 'Online Specialist' : 'In-Clinic Specialist'}
                </span>
              </div>

              <p class="text-sm font-semibold text-primary mb-2">${doc.title}</p>
              <p class="text-xs text-muted mb-4">${doc.hospital}</p>

              <div class="flex items-center gap-6 text-sm flex-wrap">
                <div class="flex items-center gap-1 font-bold text-dark">
                  ${window.MediCareIcons.star(16)}
                  <span>${doc.rating}</span>
                  <span class="text-muted font-normal">(${doc.reviewCount} reviews)</span>
                </div>
                <div>
                  <span class="font-bold text-dark">${doc.experience} Years</span>
                  <span class="text-muted"> Experience</span>
                </div>
                <div>
                  <span class="font-bold text-dark">$${doc.fee}</span>
                  <span class="text-muted"> / Consultation</span>
                </div>
              </div>
            </div>

            <!-- Header Actions -->
            <div class="flex flex-col gap-3">
              <button class="btn btn-primary btn-lg" onclick="window.startBookingWithDoctor('${doc.id}', '${doc.mode}')">
                ${window.MediCareIcons.calendar(18)} Book Appointment
              </button>
              <button class="btn btn-outline" onclick="alert('Doctor communication portal: You can message Dr. Wilson once an appointment is active.');">
                ${window.MediCareIcons.messageSquare(16)} Message Doctor
              </button>
            </div>
          </div>
        </div>

        <!-- 2 Column Layout: Info Tabs Left + Interactive Availability Matrix Right -->
        <div class="grid gap-8" style="grid-template-columns: 1.2fr 0.8fr; align-items: start;">
          <!-- Left Column: Profile Sections -->
          <div class="flex flex-col gap-6">
            <!-- About Section -->
            <div class="card p-6">
              <h3 class="text-base font-bold text-navy mb-3">About ${doc.name}</h3>
              <p class="text-sm text-muted" style="line-height: 1.7;">
                ${doc.about}
              </p>
            </div>

            <!-- Qualifications -->
            <div class="card p-6">
              <h3 class="text-base font-bold text-navy mb-3">Education & Board Certifications</h3>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 10px;">
                ${doc.qualifications.map(q => `
                  <li class="flex items-center gap-3 text-sm text-dark">
                    <span style="color: var(--success);">${window.MediCareIcons.checkCircle(16)}</span>
                    <span>${q}</span>
                  </li>
                `).join('')}
              </ul>
            </div>

            <!-- Consultation Modes & Clinical Location -->
            <div class="card p-6">
              <h3 class="text-base font-bold text-navy mb-3">Consultation Modes</h3>
              <div class="p-4 rounded-xl" style="background: ${isOnline ? '#f3e8ff' : '#e0f2fe'}; border: 1px solid ${isOnline ? '#ddd6fe' : '#bae6fd'};">
                <div class="flex items-center gap-3 mb-2">
                  <span style="color: ${isOnline ? '#7c3aed' : '#0284c7'};">
                    ${isOnline ? window.MediCareIcons.video(22) : window.MediCareIcons.building(22)}
                  </span>
                  <div>
                    <h4 class="text-sm font-bold text-navy" style="margin: 0;">
                      ${isOnline ? 'Dedicated Online Consultation Mode' : 'Dedicated In-Clinic Consultation Mode'}
                    </h4>
                    <p class="text-xs text-muted" style="margin: 0;">
                      ${isOnline ? 'Encrypted HD Video & Patient Telemetry' : 'In-person diagnosis & physical examinations'}
                    </p>
                  </div>
                </div>
                <p class="text-xs text-navy font-semibold mt-2">
                  ${isOnline ? 'Virtual Telehealth Suite: ' + doc.clinicAddress : 'Facility: ' + doc.clinicAddress}
                </p>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Availability UI -->
          <div class="card p-6" style="position: sticky; top: 96px;">
            <div class="flex items-center justify-between pb-3 mb-4" style="border-bottom: 1px solid var(--border-subtle);">
              <h3 class="text-base font-bold text-navy" style="margin: 0;">Check Availability</h3>
              <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                ${doc.mode} Mode
              </span>
            </div>

            <!-- Date Selector (Today, Tomorrow, Upcoming) -->
            <div class="mb-4">
              <label class="input-label mb-2 block">Select Date</label>
              <div class="flex gap-2">
                <button type="button" class="tab-pill active flex-1 text-center" id="prof-date-today" onclick="window.selectProfileDate('2026-09-14', this)">
                  Today (Sep 14)
                </button>
                <button type="button" class="tab-pill flex-1 text-center" id="prof-date-tomorrow" onclick="window.selectProfileDate('2026-09-15', this)">
                  Tomorrow (Sep 15)
                </button>
                <button type="button" class="tab-pill flex-1 text-center" id="prof-date-wed" onclick="window.selectProfileDate('2026-09-16', this)">
                  Wed (Sep 16)
                </button>
              </div>
            </div>

            <!-- Slot Matrix -->
            <div class="mb-6">
              <div class="flex items-center justify-between mb-2">
                <label class="input-label" style="margin: 0;">Select Available Time</label>
                <span class="text-xs text-muted">Timezone: EDT</span>
              </div>

              <!-- Slots Grid -->
              <div id="profile-slots-container" class="grid gap-2" style="grid-template-columns: repeat(3, 1fr);">
                <!-- Populated via loadProfileSlots -->
              </div>
            </div>

            <!-- Legend -->
            <div class="flex items-center justify-between text-xs text-muted pt-3 mb-5" style="border-top: 1px solid var(--border-subtle);">
              <span class="flex items-center gap-1">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--primary);"></span> Selected
              </span>
              <span class="flex items-center gap-1">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: #e2e8f0;"></span> Available
              </span>
              <span class="flex items-center gap-1">
                <span style="width: 8px; height: 8px; border-radius: 50%; background: #94a3b8;"></span> Booked
              </span>
            </div>

            <!-- Continue to Booking Wizard CTA -->
            <button class="btn btn-primary w-full btn-lg" id="btn-proceed-profile-book" onclick="window.proceedToWizardFromProfile('${doc.id}')">
              Proceed to Book Slot
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Profile Slot Controller
  let selectedProfileDate = '2026-09-14';
  let selectedProfileSlot = '10:30 AM';

  window.selectProfileDate = function(dateStr, btnElement) {
    selectedProfileDate = dateStr;
    const parent = btnElement.parentElement;
    parent.querySelectorAll('.tab-pill').forEach(p => p.classList.remove('active'));
    btnElement.classList.add('active');

    const root = document.getElementById('doctor-profile-root');
    if (root) {
      window.loadProfileSlots(root.dataset.doctorId, dateStr);
    }
  };

  window.loadProfileSlots = async function(doctorId, date) {
    const container = document.getElementById('profile-slots-container');
    if (!container) return;

    container.innerHTML = `
      <div class="skeleton skeleton-text w-full" style="height: 38px;"></div>
      <div class="skeleton skeleton-text w-full" style="height: 38px;"></div>
      <div class="skeleton skeleton-text w-full" style="height: 38px;"></div>
    `;

    const res = await window.apiService.getDoctorSlots(doctorId, date, 'ONLINE');
    const slots = res.data;

    container.innerHTML = slots.map(s => {
      const isSelected = s.time === selectedProfileSlot;
      const isBooked = s.isBooked;

      let cls = 'slot-item text-xs py-2';
      if (isBooked) cls += ' booked';
      if (isSelected && !isBooked) cls += ' selected';

      return `
        <button 
          type="button" 
          class="${cls}" 
          ${isBooked ? 'disabled title="Slot already booked by another patient"' : ''}
          onclick="window.selectSlotInProfile('${s.time}', this)"
        >
          ${s.time}
        </button>
      `;
    }).join('');
  };

  window.selectSlotInProfile = function(time, btn) {
    selectedProfileSlot = time;
    const container = document.getElementById('profile-slots-container');
    if (container) {
      container.querySelectorAll('.slot-item').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    }
  };

  window.proceedToWizardFromProfile = function(doctorId) {
    const doc = window.storageService.getDoctorById(doctorId);
    if (!doc) return;
    window.startBookingWithDoctor(doctorId, doc.mode, selectedProfileDate, selectedProfileSlot);
  };

  window.renderDoctorProfilePage = renderDoctorProfilePage;
})();
