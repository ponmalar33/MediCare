/**
 * MediCare - High-End Public Landing Page
 */
(function() {
  function renderLandingPage() {
    const doctors = window.storageService.getDoctors().slice(0, 6);
    const specialties = window.MediCareTypes.SPECIALTIES;

    return `
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-grid">
            <!-- Left Hero Content -->
            <div>
              <div class="hero-badge">
                ${window.MediCareIcons.shieldCheck(16)}
                <span>Trusted by 10,000+ Patients Nationwide</span>
              </div>
              <h1 class="hero-title">
                Healthcare that <span>fits your life.</span>
              </h1>
              <p class="hero-subtitle">
                Find trusted doctors, check real-time availability, and book online or in-clinic appointments in just a few clicks.
              </p>

              <div class="hero-actions">
                <button class="btn btn-primary btn-lg" onclick="window.appRouter.navigate('find-doctors')">
                  ${window.MediCareIcons.search(18)} Find a Doctor
                </button>
                <button class="btn btn-secondary btn-lg" onclick="window.appRouter.navigate('book-appointment')">
                  ${window.MediCareIcons.calendar(18)} Book an Appointment
                </button>
              </div>

              <div class="hero-stats-mini">
                <div class="hero-stat-item">
                  <h4>500+</h4>
                  <p>Certified Specialists</p>
                </div>
                <div class="hero-stat-item">
                  <h4>98%</h4>
                  <p>Patient Satisfaction</p>
                </div>
                <div class="hero-stat-item">
                  <h4>24/7</h4>
                  <p>Telehealth Availability</p>
                </div>
              </div>
            </div>

            <!-- Right Hero Visual with Floating UI Cards -->
            <div class="hero-visual-wrap">
              <div class="hero-image-box">
                <img src="assets/images/hero.jpg" alt="MediCare Modern Clinical Practice" />
              </div>

              <!-- Floating Card 1: Appointment Confirmed -->
              <div class="floating-card floating-card-1 animate-float-1">
                <div class="floating-icon-box" style="background: #dcfce7; color: #16a34a;">
                  ${window.MediCareIcons.checkCircle(20)}
                </div>
                <div>
                  <h6 style="font-size: 0.85rem; font-weight: 700; color: #0f172a; margin: 0;">Appointment Confirmed</h6>
                  <p style="font-size: 0.72rem; color: #64748b; margin: 0;">Dr. Sarah Wilson • 10:30 AM</p>
                </div>
              </div>

              <!-- Floating Card 2: Doctor Available -->
              <div class="floating-card floating-card-2 animate-float-2">
                <div class="floating-icon-box" style="background: #e0f2fe; color: #0284c7;">
                  ${window.MediCareIcons.heartPulse(20)}
                </div>
                <div>
                  <h6 style="font-size: 0.85rem; font-weight: 700; color: #0f172a; margin: 0;">Doctor Available</h6>
                  <p style="font-size: 0.72rem; color: #64748b; margin: 0;">18 Specialists Online Now</p>
                </div>
              </div>

              <!-- Floating Card 3: Online Consultation -->
              <div class="floating-card floating-card-3 animate-float-1">
                <div class="floating-icon-box" style="background: #f3e8ff; color: #7c3aed;">
                  ${window.MediCareIcons.video(20)}
                </div>
                <div>
                  <h6 style="font-size: 0.85rem; font-weight: 700; color: #0f172a; margin: 0;">Online Consultation</h6>
                  <p style="font-size: 0.72rem; color: #64748b; margin: 0;">HD Video & Instant Chat</p>
                </div>
              </div>

              <!-- Floating Card 4: 4.9 Patient Rating -->
              <div class="floating-card floating-card-4 animate-float-2">
                <div class="floating-icon-box" style="background: #fef3c7; color: #d97706;">
                  ${window.MediCareIcons.star(18)}
                </div>
                <div>
                  <h6 style="font-size: 0.85rem; font-weight: 700; color: #0f172a; margin: 0;">4.9 Patient Rating</h6>
                  <p style="font-size: 0.72rem; color: #64748b; margin: 0;">From 10,000+ Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Quick Doctor Search Floating Panel -->
      <section class="container search-panel-wrap">
        <div class="search-panel">
          <form id="quick-search-form" onsubmit="window.handleQuickSearch(event)">
            <div class="search-panel-grid">
              <!-- Search Doctor Name -->
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Search Doctor</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.search(16)}</span>
                  <input type="text" id="quick-doctor-query" class="input-control has-left-icon" placeholder="Doctor name or condition..." />
                </div>
              </div>

              <!-- Specialty -->
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Specialty</label>
                <select id="quick-specialty" class="input-control input-select">
                  <option value="all">All Specialties</option>
                  ${specialties.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
                </select>
              </div>

              <!-- Location -->
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Location</label>
                <select id="quick-location" class="input-control input-select">
                  <option value="all">Any Location</option>
                  <option value="telehealth">Virtual Telehealth</option>
                  <option value="new-york">New York Clinics</option>
                  <option value="boston">Boston Medical Center</option>
                </select>
              </div>

              <!-- Appointment Mode -->
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Appointment Mode</label>
                <select id="quick-mode" class="input-control input-select">
                  <option value="all">All Modes</option>
                  <option value="ONLINE">Online Video</option>
                  <option value="OFFLINE">In-Clinic Visit</option>
                </select>
              </div>

              <!-- Search Button -->
              <button type="submit" class="btn btn-primary" style="height: 44px; padding: 0 24px;">
                ${window.MediCareIcons.search(18)} Search
              </button>
            </div>

            <!-- Quick Filter: Available Today -->
            <div class="filter-pill-row">
              <span class="text-xs font-semibold text-muted">Quick filters:</span>
              <button type="button" class="tab-pill active" onclick="this.classList.toggle('active')">
                ${window.MediCareIcons.clock(14)} Available Today
              </button>
              <button type="button" class="tab-pill" onclick="this.classList.toggle('active')">
                ${window.MediCareIcons.video(14)} Online Consultation
              </button>
              <button type="button" class="tab-pill" onclick="this.classList.toggle('active')">
                ${window.MediCareIcons.building(14)} In-Clinic Visit
              </button>
              <button type="button" class="tab-pill" onclick="this.classList.toggle('active')">
                ${window.MediCareIcons.star(14)} Top Rated (4.8+)
              </button>
            </div>
          </form>
        </div>
      </section>

      <!-- Specialties Section -->
      <section class="container" style="margin-bottom: 80px;" id="specialties-section">
        <div class="text-center" style="max-width: 640px; margin: 0 auto;">
          <span class="badge" style="background: #e0f2fe; color: #0284c7; margin-bottom: 10px;">Departments</span>
          <h2>Find care for what you need</h2>
          <p style="margin-top: 8px;">Explore specialized care units led by board-certified physicians across major medical disciplines.</p>
        </div>

        <div class="specialties-grid">
          ${specialties.map(spec => {
            let iconSvg = window.MediCareIcons.stethoscope(24);
            if (spec.icon === 'heart-pulse') iconSvg = window.MediCareIcons.heartPulse(24);
            if (spec.icon === 'sparkles') iconSvg = window.MediCareIcons.sparkles(24);
            if (spec.icon === 'brain') iconSvg = window.MediCareIcons.brain(24);
            if (spec.icon === 'baby') iconSvg = window.MediCareIcons.baby(24);
            if (spec.icon === 'bone') iconSvg = window.MediCareIcons.bone(24);
            if (spec.icon === 'smile') iconSvg = window.MediCareIcons.smile(24);
            if (spec.icon === 'ear') iconSvg = window.MediCareIcons.ear(24);

            return `
              <div class="specialty-card" onclick="window.filterBySpecialty('${spec.id}')">
                <div>
                  <div class="specialty-icon-box">
                    ${iconSvg}
                  </div>
                  <h4 class="text-base font-bold text-navy" style="margin-bottom: 6px;">${spec.name}</h4>
                  <p class="text-xs text-muted" style="line-height: 1.5; margin-bottom: 16px;">${spec.description}</p>
                </div>
                <div class="flex items-center justify-between pt-3" style="border-top: 1px solid var(--border-subtle);">
                  <span class="text-xs font-semibold text-primary">${spec.doctorCount} Doctors</span>
                  <span class="text-primary">${window.MediCareIcons.arrowRight(16)}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Featured Doctors Section -->
      <section class="container" style="margin-bottom: 80px;" id="featured-doctors-section">
        <div class="flex items-center justify-between mb-4">
          <div>
            <span class="badge" style="background: #f0fdfa; color: #0d9488; margin-bottom: 8px;">Our Specialists</span>
            <h2>Meet our trusted specialists</h2>
            <p style="margin-top: 4px;">Top-rated practitioners with proven expertise in remote and clinical care.</p>
          </div>
          <button class="btn btn-outline" onclick="window.appRouter.navigate('find-doctors')">
            View All Doctors ${window.MediCareIcons.arrowRight(16)}
          </button>
        </div>

        <div class="doctors-grid">
          ${doctors.map(doc => {
            const isOnline = doc.mode === 'ONLINE';
            return `
              <div class="doctor-card">
                <div class="doctor-card-media">
                  <img src="${doc.avatar || 'assets/images/hero.jpg'}" alt="${doc.name}" onerror="this.onerror=null; this.src='assets/images/hero.jpg';" />
                  <span class="doctor-mode-badge-top badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                    ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
                    ${isOnline ? 'Online Video' : 'In-Clinic Visit'}
                  </span>
                </div>
                <div class="doctor-card-content">
                  <div class="flex items-center justify-between mb-1">
                    <span class="badge badge-verified">
                      ${window.MediCareIcons.shieldCheck(12)} Verified
                    </span>
                    <div class="flex items-center gap-1 text-xs font-bold text-dark">
                      ${window.MediCareIcons.star(14)}
                      <span>${doc.rating}</span>
                      <span class="text-muted font-normal">(${doc.reviewCount})</span>
                    </div>
                  </div>

                  <h4 class="text-base font-bold text-navy" style="margin-bottom: 2px;">${doc.name}</h4>
                  <p class="text-xs text-primary font-semibold mb-2">${doc.specialty}</p>

                  <div class="flex items-center justify-between text-xs text-muted mb-3">
                    <span>${doc.experience} Years Experience</span>
                    <span class="font-bold text-dark text-sm">$${doc.fee} / visit</span>
                  </div>

                  <div class="p-2 rounded-md mb-4" style="background: #f8fafc; font-size: 0.75rem; color: #475569;">
                    <strong class="text-dark">Next Slot:</strong> ${doc.nextSlot}
                  </div>

                  <div class="flex items-center gap-2 mt-auto">
                    <button class="btn btn-outline btn-sm w-full" onclick="window.viewDoctorProfile('${doc.id}')">
                      View Profile
                    </button>
                    <button class="btn btn-primary btn-sm w-full" onclick="window.startBookingWithDoctor('${doc.id}', '${doc.mode}')">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- How It Works Timeline -->
      <section class="timeline-section" id="how-it-works-section">
        <div class="container text-center" style="max-width: 620px; margin: 0 auto;">
          <span class="badge" style="background: #e0f2fe; color: #0284c7; margin-bottom: 10px;">Simple Process</span>
          <h2>How MediCare Works</h2>
          <p style="margin-top: 8px;">Experience seamless, transparent healthcare scheduling in four simple steps.</p>
        </div>

        <div class="container timeline-grid">
          <!-- Step 1 -->
          <div class="timeline-card">
            <div class="timeline-num">01</div>
            <h4 class="text-base font-bold text-navy mb-2">Choose Specialty</h4>
            <p class="text-xs text-muted">Select from 25+ verified medical departments tailored to your health symptoms.</p>
          </div>

          <!-- Step 2 -->
          <div class="timeline-card">
            <div class="timeline-num" style="background: #0d9488;">02</div>
            <h4 class="text-base font-bold text-navy mb-2">Find Your Doctor</h4>
            <p class="text-xs text-muted">Filter top specialists by consultation mode (Online Telehealth or In-Clinic visit).</p>
          </div>

          <!-- Step 3 -->
          <div class="timeline-card">
            <div class="timeline-num" style="background: #7c3aed;">03</div>
            <h4 class="text-base font-bold text-navy mb-2">Select Available Slot</h4>
            <p class="text-xs text-muted">Check live real-time calendar availability and pick a time that matches your day.</p>
          </div>

          <!-- Step 4 -->
          <div class="timeline-card">
            <div class="timeline-num" style="background: #0284c7;">04</div>
            <h4 class="text-base font-bold text-navy mb-2">Confirm Appointment</h4>
            <p class="text-xs text-muted">Receive instant digital confirmation with video call link or clinic room directions.</p>
          </div>
        </div>
      </section>

      <!-- Trust Statistics Section -->
      <section class="trust-section">
        <div class="container trust-grid">
          <div class="trust-item">
            <h2>500+</h2>
            <p>Qualified Doctors</p>
          </div>
          <div class="trust-item">
            <h2>25+</h2>
            <p>Medical Specialties</p>
          </div>
          <div class="trust-item">
            <h2>10K+</h2>
            <p>Completed Appointments</p>
          </div>
          <div class="trust-item">
            <h2>98%</h2>
            <p>Patient Satisfaction</p>
          </div>
        </div>
      </section>

      <!-- Modern Footer -->
      <footer style="background: #0f172a; color: #ffffff; padding: 60px 0 30px 0;">
        <div class="container">
          <div style="display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.2fr; gap: 40px; margin-bottom: 40px;">
            <div>
              <div class="flex items-center gap-2 mb-3">
                ${window.MediCareIcons.logo(32)}
                <span style="font-size: 1.4rem; font-weight: 800; color: #ffffff;">MediCare</span>
              </div>
              <p style="color: #94a3b8; font-size: 0.875rem; line-height: 1.6; max-width: 300px;">
                "Better Care. Better Connected." Production-quality healthcare SaaS appointment and telehealth platform.
              </p>
            </div>

            <div>
              <h5 class="text-sm font-bold text-white mb-3">Patient Resources</h5>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #94a3b8;">
                <li><a href="#specialties-section" style="color: #94a3b8;">Specialties</a></li>
                <li><a href="#" onclick="window.appRouter.navigate('find-doctors'); return false;" style="color: #94a3b8;">Find Doctors</a></li>
                <li><a href="#" onclick="window.appRouter.navigate('book-appointment'); return false;" style="color: #94a3b8;">Telehealth Consults</a></li>
                <li><a href="#" onclick="window.appRouter.navigate('book-appointment'); return false;" style="color: #94a3b8;">In-Clinic Visits</a></li>
              </ul>
            </div>

            <div>
              <h5 class="text-sm font-bold text-white mb-3">Portals</h5>
              <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px; font-size: 0.85rem; color: #94a3b8;">
                <li><a href="#" onclick="window.appRouter.navigate('patient-dashboard'); return false;" style="color: #94a3b8;">Patient Dashboard</a></li>
                <li><a href="#" onclick="window.appRouter.navigate('doctor-portal'); return false;" style="color: #94a3b8;">Doctor Schedule Portal</a></li>
                <li><a href="#" onclick="window.appRouter.navigate('admin-dashboard'); return false;" style="color: #94a3b8;">Admin Analytics Hub</a></li>
              </ul>
            </div>

            <div>
              <h5 class="text-sm font-bold text-white mb-3">24/7 Clinical Support</h5>
              <p style="color: #94a3b8; font-size: 0.85rem; margin-bottom: 8px;">For medical inquiries or appointment support:</p>
              <p class="font-bold text-white text-base mb-1">+1 (800) 555-CARE</p>
              <p style="color: #64748b; font-size: 0.75rem;">If you are experiencing a life-threatening emergency, please dial 911 immediately.</p>
            </div>
          </div>

          <div style="border-top: 1px solid #1e293b; padding-top: 24px; display: flex; align-items: center; justify-content: space-between; font-size: 0.8rem; color: #64748b;">
            <span>&copy; 2026 MediCare Healthcare Systems Inc. All rights reserved.</span>
            <span>Enterprise Digital Health Platform</span>
          </div>
        </div>
      </footer>
    `;
  }

  window.renderLandingPage = renderLandingPage;
})();
