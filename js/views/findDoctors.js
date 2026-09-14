/**
 * MediCare - Find Doctors Page with Advanced Filters & Cards
 */
(function() {
  function renderFindDoctorsPage() {
    const specialties = window.MediCareTypes.SPECIALTIES;
    const doctors = window.storageService.getDoctors();

    return `
      <div class="animate-fade-in">
        <!-- Page Header -->
        <div class="mb-6">
          <h1 style="font-size: 2.2rem; font-weight: 800; color: var(--text-navy); margin-bottom: 6px;">
            Find the right doctor for you
          </h1>
          <p class="text-sm text-muted">
            Book top-rated specialists for virtual telehealth consultations or in-person clinic visits.
          </p>
        </div>

        <!-- Large Search Bar Header -->
        <div class="card p-3 mb-8" style="box-shadow: var(--shadow-md);">
          <div class="flex items-center gap-3">
            <div class="input-wrapper flex-1">
              <span class="input-icon-left">${window.MediCareIcons.search(18)}</span>
              <input 
                type="text" 
                id="doctor-search-input" 
                class="input-control has-left-icon" 
                placeholder="Search doctors by name, specialty, hospital, or medical condition..." 
                oninput="window.applyDoctorFilters()"
                style="border: none; background: transparent; font-size: 1rem;"
              />
            </div>
            <button class="btn btn-primary" onclick="window.applyDoctorFilters()">
              ${window.MediCareIcons.search(16)} Search
            </button>
          </div>
        </div>

        <!-- Layout Grid: Filter Sidebar + Doctor Results -->
        <div class="grid gap-8" style="grid-template-columns: 280px 1fr; align-items: start;">
          <!-- Filter Sidebar -->
          <div class="card p-5" style="position: sticky; top: 96px;">
            <div class="flex items-center justify-between pb-3 mb-4" style="border-bottom: 1px solid var(--border-subtle);">
              <div class="flex items-center gap-2">
                ${window.MediCareIcons.filter(16)}
                <h4 class="text-sm font-bold text-navy" style="margin: 0;">Filters</h4>
              </div>
              <button class="btn btn-ghost btn-sm text-xs" onclick="window.resetDoctorFilters()">
                Reset
              </button>
            </div>

            <!-- Filter: Appointment Mode -->
            <div class="mb-5">
              <label class="input-label mb-2 block">Appointment Mode</label>
              <div class="flex flex-col gap-2">
                <label class="flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                  <input type="radio" name="filter-mode" value="all" checked onchange="window.applyDoctorFilters()" />
                  <span>All Modes</span>
                </label>
                <label class="flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                  <input type="radio" name="filter-mode" value="ONLINE" onchange="window.applyDoctorFilters()" />
                  <span class="badge badge-online">Online Telehealth</span>
                </label>
                <label class="flex items-center gap-2 text-xs font-semibold text-navy cursor-pointer">
                  <input type="radio" name="filter-mode" value="OFFLINE" onchange="window.applyDoctorFilters()" />
                  <span class="badge badge-offline">Offline In-Clinic</span>
                </label>
              </div>
            </div>

            <!-- Filter: Specialty -->
            <div class="mb-5">
              <label class="input-label mb-2 block">Specialty</label>
              <select id="filter-specialty" class="input-control input-select text-xs" onchange="window.applyDoctorFilters()">
                <option value="all">All Specialties</option>
                ${specialties.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
              </select>
            </div>

            <!-- Filter: Availability -->
            <div class="mb-5">
              <label class="input-label mb-2 block">Availability</label>
              <select id="filter-availability" class="input-control input-select text-xs" onchange="window.applyDoctorFilters()">
                <option value="all">Any Day</option>
                <option value="today">Available Today</option>
                <option value="tomorrow">Available Tomorrow</option>
                <option value="weekend">Available This Weekend</option>
              </select>
            </div>

            <!-- Filter: Minimum Rating -->
            <div class="mb-5">
              <label class="input-label mb-2 block">Patient Rating</label>
              <div class="flex flex-col gap-2 text-xs font-medium text-navy">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="filter-rating" value="0" checked onchange="window.applyDoctorFilters()" />
                  <span>Any Rating</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="filter-rating" value="4.8" onchange="window.applyDoctorFilters()" />
                  <span class="flex items-center gap-1">${window.MediCareIcons.star(12)} 4.8 & Above</span>
                </label>
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="filter-rating" value="4.5" onchange="window.applyDoctorFilters()" />
                  <span class="flex items-center gap-1">${window.MediCareIcons.star(12)} 4.5 & Above</span>
                </label>
              </div>
            </div>

            <!-- Filter: Maximum Fee -->
            <div class="mb-4">
              <div class="flex items-center justify-between mb-1">
                <label class="input-label">Max Consultation Fee</label>
                <span id="fee-display-val" class="text-xs font-bold text-primary">$200</span>
              </div>
              <input 
                type="range" 
                id="filter-fee" 
                min="50" 
                max="200" 
                step="10" 
                value="200" 
                class="w-full"
                oninput="document.getElementById('fee-display-val').textContent = '$' + this.value; window.applyDoctorFilters();" 
              />
              <div class="flex justify-between text-xs text-muted mt-1">
                <span>$50</span>
                <span>$200</span>
              </div>
            </div>
          </div>

          <!-- Doctor Result Cards Container -->
          <div>
            <div class="flex items-center justify-between mb-4">
              <span id="doctor-count-label" class="text-sm font-semibold text-muted">
                Showing ${doctors.length} verified doctors
              </span>
              <div class="flex items-center gap-2">
                <span class="text-xs text-muted font-medium">Sort by:</span>
                <select id="doctor-sort-by" class="input-control input-select text-xs py-1" style="width: 140px;" onchange="window.applyDoctorFilters()">
                  <option value="rating">Top Rated</option>
                  <option value="experience">Experience</option>
                  <option value="fee-low">Fee: Low to High</option>
                  <option value="fee-high">Fee: High to Low</option>
                </select>
              </div>
            </div>

            <!-- Cards Grid -->
            <div id="doctor-results-grid" class="flex flex-col gap-4">
              <!-- Dynamically populated by applyDoctorFilters -->
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Filter & Search Engine
  window.applyDoctorFilters = function() {
    const query = (document.getElementById('doctor-search-input')?.value || '').toLowerCase();
    const specialty = document.getElementById('filter-specialty')?.value || 'all';
    const mode = document.querySelector('input[name="filter-mode"]:checked')?.value || 'all';
    const minRating = parseFloat(document.querySelector('input[name="filter-rating"]:checked')?.value || '0');
    const maxFee = parseFloat(document.getElementById('filter-fee')?.value || '200');
    const sortBy = document.getElementById('doctor-sort-by')?.value || 'rating';

    let list = window.storageService.getDoctors();

    // Query filter
    if (query) {
      list = list.filter(d => 
        d.name.toLowerCase().includes(query) ||
        d.specialty.toLowerCase().includes(query) ||
        d.hospital.toLowerCase().includes(query) ||
        d.about.toLowerCase().includes(query)
      );
    }

    // Specialty filter
    if (specialty !== 'all') {
      list = list.filter(d => d.specialtyId === specialty || d.specialty.toLowerCase() === specialty.toLowerCase());
    }

    // Mode filter
    if (mode !== 'all') {
      list = list.filter(d => d.mode === mode);
    }

    // Rating filter
    if (minRating > 0) {
      list = list.filter(d => d.rating >= minRating);
    }

    // Fee filter
    list = list.filter(d => d.fee <= maxFee);

    // Sorting
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'experience') list.sort((a, b) => b.experience - a.experience);
    if (sortBy === 'fee-low') list.sort((a, b) => a.fee - b.fee);
    if (sortBy === 'fee-high') list.sort((a, b) => b.fee - a.fee);

    // Render results
    const grid = document.getElementById('doctor-results-grid');
    const countLabel = document.getElementById('doctor-count-label');
    if (!grid) return;

    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} verified doctors`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="card empty-state">
          <div class="empty-state-icon">
            ${window.MediCareIcons.search(32)}
          </div>
          <h3 class="empty-state-title">No doctors match your criteria</h3>
          <p class="empty-state-desc">Try loosening your search filters or resetting to see all available specialists.</p>
          <button class="btn btn-outline" onclick="window.resetDoctorFilters()">Reset Filters</button>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map(doc => {
      const isOnline = doc.mode === 'ONLINE';
      return `
        <div class="card card-hover p-5">
          <div class="flex items-start gap-5 flex-wrap md:flex-nowrap">
            <!-- Avatar Left -->
            <img 
              src="${doc.avatar || 'assets/images/hero.jpg'}" 
              alt="${doc.name}" 
              onerror="this.onerror=null; this.src='assets/images/hero.jpg';"
              style="width: 100px; height: 100px; border-radius: var(--radius-lg); object-fit: cover; border: 2px solid #e2e8f0; flex-shrink: 0;"
            />

            <!-- Main Info Center -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1 flex-wrap">
                <h3 class="text-lg font-bold text-navy" style="margin: 0;">${doc.name}</h3>
                <span class="badge badge-verified">
                  ${window.MediCareIcons.shieldCheck(12)} Verified
                </span>
                <span class="badge ${isOnline ? 'badge-online' : 'badge-offline'}">
                  ${isOnline ? window.MediCareIcons.video(12) : window.MediCareIcons.building(12)}
                  ${isOnline ? 'Online Telehealth' : 'In-Clinic Physical Visit'}
                </span>
              </div>

              <p class="text-xs font-semibold text-primary mb-2">${doc.title}</p>
              <p class="text-xs text-muted mb-3" style="line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
                ${doc.about}
              </p>

              <div class="flex items-center gap-4 text-xs text-muted flex-wrap">
                <span class="flex items-center gap-1 font-bold text-dark">
                  ${window.MediCareIcons.star(14)} ${doc.rating} (${doc.reviewCount} reviews)
                </span>
                <span>•</span>
                <span>${doc.experience} Years Experience</span>
                <span>•</span>
                <span>${doc.hospital}</span>
              </div>
            </div>

            <!-- Price & Actions Right -->
            <div class="flex flex-col items-end justify-between self-stretch pl-4" style="border-left: 1px solid var(--border-subtle); min-width: 160px;">
              <div class="text-right">
                <span class="text-xs text-muted block">Consultation Fee</span>
                <span class="text-xl font-extrabold text-navy">$${doc.fee}</span>
              </div>

              <div class="text-right my-2">
                <span class="text-xs text-success font-semibold flex items-center gap-1 justify-end">
                  ${window.MediCareIcons.clock(12)} ${doc.nextSlot}
                </span>
              </div>

              <div class="flex flex-col gap-2 w-full">
                <button class="btn btn-outline btn-sm w-full" onclick="window.viewDoctorProfile('${doc.id}')">
                  View Profile
                </button>
                <button class="btn btn-primary btn-sm w-full" onclick="window.startBookingWithDoctor('${doc.id}', '${doc.mode}')">
                  Book Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  };

  window.resetDoctorFilters = function() {
    const input = document.getElementById('doctor-search-input');
    const spec = document.getElementById('filter-specialty');
    const fee = document.getElementById('filter-fee');
    const feeDisp = document.getElementById('fee-display-val');

    if (input) input.value = '';
    if (spec) spec.value = 'all';
    if (fee) fee.value = 200;
    if (feeDisp) feeDisp.textContent = '$200';

    const allRadio = document.querySelector('input[name="filter-mode"][value="all"]');
    if (allRadio) allRadio.checked = true;

    const allRating = document.querySelector('input[name="filter-rating"][value="0"]');
    if (allRating) allRating.checked = true;

    window.applyDoctorFilters();
  };

  window.renderFindDoctorsPage = renderFindDoctorsPage;
})();
