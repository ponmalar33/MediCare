/**
 * MediCare - Master Application Router & State Orchestrator
 */
(function() {
  class AppRouter {
    constructor() {
      this.currentRoute = 'landing';
      this.routeParams = null;
      this.init();
    }

    init() {
      window.addEventListener('popstate', () => {
        const hash = window.location.hash.replace('#', '') || 'landing';
        this.navigate(hash, false);
      });
      const initial = window.location.hash.replace('#', '') || 'landing';
      this.navigate(initial, false);
    }

    async navigate(route, updateHistory = true) {
      const user = window.storageService ? window.storageService.getCurrentUser() : null;
      const token = localStorage.getItem('medicare_jwt_token');
      const isAuthenticated = !!(user && token);

      const protectedRoutes = [
        'patient-dashboard',
        'doctor-portal',
        'admin-dashboard',
        'my-appointments',
        'profile',
        'book-appointment'
      ];

      let targetRoute = (route || 'landing').replace(/^#/, '');

      // Route Guard 1: Unauthenticated access to protected portals redirects to Sign In
      if (protectedRoutes.includes(targetRoute) && !isAuthenticated) {
        targetRoute = 'login';
        window.location.hash = 'login';
      }

      // Route Guard 2: Authenticated user attempting to view auth forms redirects to their role dashboard
      if (isAuthenticated && (targetRoute === 'login' || targetRoute === 'register')) {
        if (user.role === 'DOCTOR') targetRoute = 'doctor-portal';
        else if (user.role === 'ADMIN') targetRoute = 'admin-dashboard';
        else targetRoute = 'patient-dashboard';
      }

      // Route Guard 3: Role-based authorization
      if (isAuthenticated) {
        if (targetRoute === 'doctor-portal' && user.role !== 'DOCTOR' && user.role !== 'ADMIN') {
          targetRoute = 'patient-dashboard';
        } else if (targetRoute === 'admin-dashboard' && user.role !== 'ADMIN') {
          targetRoute = user.role === 'DOCTOR' ? 'doctor-portal' : 'patient-dashboard';
        } else if (targetRoute === 'patient-dashboard' && user.role === 'DOCTOR') {
          targetRoute = 'doctor-portal';
        }
      }

      this.currentRoute = targetRoute;
      if (updateHistory && window.location.hash.replace('#', '') !== targetRoute) {
        window.location.hash = targetRoute;
      }

      // Render immediately for instant, zero-flicker UI response
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Synchronize with backend in background and update view when data arrives
      if (window.storageService && window.storageService.syncAllFromBackend) {
        window.storageService.syncAllFromBackend().then(updated => {
          if (updated && this.currentRoute === targetRoute) {
            this.render();
          }
        });
      }
    }

    render() {
      const container = document.getElementById('app-viewport');
      const user = window.storageService ? window.storageService.getCurrentUser() : null;
      const isPublic = ['landing', 'login', 'register'].includes(this.currentRoute);

      // Expo demo banner removed from public production UI
      window.renderExpoBanner();

      // Show/hide public navbar vs app shell
      const publicNav = document.getElementById('public-nav-container');
      const appShell = document.getElementById('app-shell-container');

      if (isPublic) {
        if (publicNav) publicNav.style.display = 'block';
        if (container) {
          container.style.display = 'block';
        }
        if (appShell) appShell.style.display = 'none';

        if (this.currentRoute === 'landing') {
          container.innerHTML = window.renderLandingPage();
        } else if (this.currentRoute === 'login') {
          container.innerHTML = window.renderLoginPage();
        } else if (this.currentRoute === 'register') {
          container.innerHTML = window.renderRegisterPage();
        }
      } else {
        if (publicNav) publicNav.style.display = 'none';
        if (container) {
          container.style.display = 'none';
          container.innerHTML = '';
        }
        if (appShell) appShell.style.display = 'flex';

        window.renderSidebar();
        window.renderHeader();

        const mainViewport = document.getElementById('main-content-viewport');
        if (!mainViewport) return;

        if (this.currentRoute === 'patient-dashboard') {
          mainViewport.innerHTML = window.renderPatientDashboard();
        } else if (this.currentRoute === 'find-doctors') {
          mainViewport.innerHTML = window.renderFindDoctorsPage();
          window.applyDoctorFilters();
        } else if (this.currentRoute === 'doctor-profile') {
          const docId = this.routeParams || 'doc-1';
          mainViewport.innerHTML = window.renderDoctorProfilePage(docId);
          window.loadProfileSlots(docId, '2026-09-14');
        } else if (this.currentRoute === 'book-appointment') {
          mainViewport.innerHTML = window.renderBookingWizard();
        } else if (this.currentRoute === 'my-appointments') {
          mainViewport.innerHTML = window.renderMyAppointmentsPage();
        } else if (this.currentRoute === 'doctor-portal') {
          mainViewport.innerHTML = window.renderDoctorPortal();
        } else if (this.currentRoute === 'admin-dashboard') {
          mainViewport.innerHTML = window.renderAdminDashboard();
        } else if (this.currentRoute === 'profile') {
          mainViewport.innerHTML = window.renderProfilePage();
        } else {
          mainViewport.innerHTML = window.renderPatientDashboard();
        }
      }
    }
  }

  // ==========================================
  // TOP EXPO BANNER & ROLE SWITCHER (Disabled for clean public production UI)
  // ==========================================
  window.renderExpoBanner = function() {
    const banner = document.getElementById('expo-banner-container');
    if (banner) {
      banner.innerHTML = '';
      banner.style.display = 'none';
    }
  };

  // ==========================================
  // PUBLIC NAVBAR
  // ==========================================
  window.renderPublicNav = function() {
    const nav = document.getElementById('public-nav-container');
    if (!nav) return;

    nav.innerHTML = `
      <nav class="public-navbar">
        <div class="container navbar-inner">
          <a href="#" class="brand-logo" onclick="window.appRouter.navigate('landing'); return false;">
            <div class="brand-icon-box">
              ${window.MediCareIcons.heartPulse(22)}
            </div>
            <span>MediCare</span>
          </a>

          <ul class="nav-links">
            <li><a href="#" class="nav-link active" onclick="window.appRouter.navigate('landing'); return false;">Home</a></li>
            <li><a href="#" class="nav-link" onclick="window.appRouter.navigate('find-doctors'); return false;">Find Doctors</a></li>
            <li><a href="#specialties-section" class="nav-link">Specialties</a></li>
            <li><a href="#how-it-works-section" class="nav-link">How It Works</a></li>
          </ul>

          <div class="nav-actions">
            <button class="btn btn-outline" onclick="window.appRouter.navigate('login')">
              Sign In
            </button>
            <button class="btn btn-primary" onclick="window.appRouter.navigate('book-appointment')">
              Book Appointment
            </button>
          </div>
        </div>
      </nav>
    `;
  };

  // ==========================================
  // AUTHENTICATED SIDEBAR & HEADER
  // ==========================================
  window.renderSidebar = function() {
    const sidebar = document.getElementById('app-sidebar-container');
    if (!sidebar) return;

    const user = window.storageService.getCurrentUser() || { role: 'PATIENT' };
    const route = window.appRouter.currentRoute;

    let navItems = [];
    if (user.role === 'PATIENT') {
      navItems = [
        { route: 'patient-dashboard', label: 'Overview', icon: window.MediCareIcons.activity(18) },
        { route: 'find-doctors', label: 'Find Doctors', icon: window.MediCareIcons.search(18) },
        { route: 'book-appointment', label: 'Book Visit', icon: window.MediCareIcons.calendar(18) },
        { route: 'my-appointments', label: 'My Appointments', icon: window.MediCareIcons.checkCircle(18) },
        { route: 'profile', label: 'My Profile', icon: window.MediCareIcons.user(18) }
      ];
    } else if (user.role === 'DOCTOR') {
      navItems = [
        { route: 'doctor-portal', label: 'Doctor Schedule', icon: window.MediCareIcons.calendar(18) },
        { route: 'find-doctors', label: 'Doctor Directory', icon: window.MediCareIcons.search(18) },
        { route: 'profile', label: 'Practice Profile', icon: window.MediCareIcons.user(18) }
      ];
    } else if (user.role === 'ADMIN') {
      navItems = [
        { route: 'admin-dashboard', label: 'Executive Analytics', icon: window.MediCareIcons.trendingUp(18) },
        { route: 'find-doctors', label: 'Doctors Roster', icon: window.MediCareIcons.search(18) },
        { route: 'profile', label: 'System Settings', icon: window.MediCareIcons.shieldCheck(18) }
      ];
    }

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <a href="#" class="brand-logo" onclick="window.appRouter.navigate('landing'); return false;">
          <div class="brand-icon-box" style="width: 32px; height: 32px; border-radius: 8px;">
            ${window.MediCareIcons.heartPulse(18)}
          </div>
          <span>MediCare</span>
        </a>
      </div>

      <div class="sidebar-nav">
        ${navItems.map(item => `
          <a 
            href="#${item.route}" 
            class="sidebar-item ${route === item.route ? 'active' : ''}" 
            onclick="window.appRouter.navigate('${item.route}'); return false;"
          >
            ${item.icon}
            <span>${item.label}</span>
          </a>
        `).join('')}
      </div>

      <div class="sidebar-footer">
        <a href="#" class="sidebar-item text-danger" onclick="window.handleLogout(); return false;">
          ${window.MediCareIcons.logOut(18)}
          <span>Sign Out</span>
        </a>
      </div>
    `;
  };

  window.renderHeader = function() {
    const header = document.getElementById('app-header-container');
    if (!header) return;

    const user = window.storageService.getCurrentUser() || { name: 'Alex Johnson', avatar: 'AJ', role: 'PATIENT' };
    const notifs = window.storageService.getNotifications(user.id);
    const unreadCount = notifs.filter(n => !n.read).length;

    header.innerHTML = `
      <div class="flex items-center gap-3">
        <button class="btn-icon md:hidden" onclick="document.querySelector('.app-sidebar').classList.toggle('open')">
          ${window.MediCareIcons.chevronRight(18)}
        </button>
        <div class="input-wrapper" style="width: 320px;">
          <span class="input-icon-left">${window.MediCareIcons.search(16)}</span>
          <input type="text" class="input-control has-left-icon text-xs" placeholder="Search patients, appointments, slots..." onfocus="window.appRouter.navigate('find-doctors')" />
        </div>
      </div>

      <div class="flex items-center gap-4">
        <!-- Notification Bell & Dropdown Popover -->
        <div style="position: relative;">
          <button class="btn-icon" style="position: relative;" onclick="window.toggleNotificationDropdown()">
            ${window.MediCareIcons.bell(18)}
            ${unreadCount > 0 ? `
              <span style="position: absolute; top: 4px; right: 4px; width: 8px; height: 8px; border-radius: 50%; background: #dc2626;"></span>
            ` : ''}
          </button>

          <div id="notification-popover-box" class="notification-popover" style="display: none;">
            <div class="card-header py-3 px-4 flex justify-between items-center bg-gray-50">
              <span class="font-bold text-xs text-navy">Notifications (${unreadCount} unread)</span>
              <button class="text-xs text-primary font-semibold" style="background: none; border: none; cursor: pointer;" onclick="window.storageService.markAllNotificationsRead(); window.renderHeader();">Mark all read</button>
            </div>
            <div style="max-height: 280px; overflow-y: auto;">
              ${notifs.map(n => `
                <div class="notification-item ${!n.read ? 'unread' : ''}" onclick="window.storageService.markNotificationRead('${n.id}'); window.renderHeader();">
                  <div class="notification-dot" style="${n.read ? 'background: transparent;' : ''}"></div>
                  <div class="flex-1">
                    <h6 class="text-xs font-bold text-navy mb-1">${n.title}</h6>
                    <p class="text-xs text-muted mb-1">${n.message}</p>
                    <span class="text-xs text-light" style="font-size: 0.68rem;">${n.time}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- User Profile Pill -->
        <div class="user-pill" onclick="window.appRouter.navigate('profile')">
          <div class="user-avatar">${user.avatar || 'AJ'}</div>
          <div class="text-left" style="line-height: 1.2;">
            <span class="text-xs font-bold text-navy block">${user.name}</span>
            <span class="text-xs text-muted" style="font-size: 0.7rem;">${user.role}</span>
          </div>
        </div>
      </div>
    `;
  };

  window.updateUserPillUI = function() {
    window.renderHeader();
  };

  // Notification toggle
  window.toggleNotificationDropdown = function() {
    const popover = document.getElementById('notification-popover-box');
    if (popover) {
      popover.style.display = popover.style.display === 'none' ? 'block' : 'none';
    }
  };

  // Handle clean logout -> redirect to Public Landing
  window.handleLogout = function() {
    sessionStorage.removeItem('medicare_session_active');
    if (window.apiService) {
      window.apiService.setToken(null);
    }
    if (window.storageService) {
      window.storageService.setCurrentUser(null);
    }
    localStorage.removeItem('medicare_jwt_token');
    window.showToast('You have been signed out.', 'info');
    window.appRouter.navigate('landing');
  };

  // Quick search on landing page
  window.handleQuickSearch = function(e) {
    e.preventDefault();
    const query = document.getElementById('quick-doctor-query')?.value || '';
    const spec = document.getElementById('quick-specialty')?.value || 'all';
    const mode = document.getElementById('quick-mode')?.value || 'all';

    window.appRouter.navigate('find-doctors');
    setTimeout(() => {
      const searchInput = document.getElementById('doctor-search-input');
      const specSelect = document.getElementById('filter-specialty');
      if (searchInput) searchInput.value = query;
      if (specSelect) specSelect.value = spec;
      if (mode !== 'all') {
        const radio = document.querySelector(`input[name="filter-mode"][value="${mode}"]`);
        if (radio) radio.checked = true;
      }
      window.applyDoctorFilters();
    }, 100);
  };

  window.filterBySpecialty = function(specialtyId) {
    window.appRouter.navigate('find-doctors');
    setTimeout(() => {
      const specSelect = document.getElementById('filter-specialty');
      if (specSelect) {
        specSelect.value = specialtyId;
        window.applyDoctorFilters();
      }
    }, 100);
  };

  window.viewDoctorProfile = function(docId) {
    window.appRouter.routeParams = docId;
    window.appRouter.navigate('doctor-profile');
  };

  // Auth form submissions
  window.handleLoginSubmit = async function(e) {
    e.preventDefault();
    const emailEl = document.getElementById('login-email');
    const pwdEl = document.getElementById('login-password');
    if (!emailEl || !pwdEl) return;
    const email = emailEl.value.trim();
    const pwd = pwdEl.value;

    try {
      const res = await window.apiService.login(email, pwd);
      sessionStorage.setItem('medicare_session_active', 'true');
      const user = (res.data && res.data.user) ? res.data.user : null;
      const userName = (user && user.name) ? user.name : 'User';
      window.showToast(`Welcome back, ${userName}!`, 'success');
      if (user && user.role === 'DOCTOR') window.appRouter.navigate('doctor-portal');
      else if (user && user.role === 'ADMIN') window.appRouter.navigate('admin-dashboard');
      else window.appRouter.navigate('patient-dashboard');
    } catch (err) {
      window.showToast(err.message || 'Login failed', 'error');
    }
  };

  window.handleRegisterSubmit = async function(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const phone = document.getElementById('reg-phone').value;
    const password = document.getElementById('reg-password').value;
    const confirm = document.getElementById('reg-confirm').value;

    if (password !== confirm) {
      window.showToast('Passwords do not match. Please verify.', 'error');
      return;
    }

    try {
      const res = await window.apiService.register({ name, email, phone, password, role: 'PATIENT' });
      sessionStorage.setItem('medicare_session_active', 'true');
      window.showToast('Account registered successfully! Welcome to MediCare.', 'success');
      window.appRouter.navigate('patient-dashboard');
    } catch (err) {
      window.showToast(err.message, 'error');
    }
  };

  // Toast Notification System
  window.showToast = function(message, type = 'info') {
    let container = document.getElementById('toast-mount');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-mount';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const item = document.createElement('div');
    item.className = `toast-item toast-${type}`;

    let icon = window.MediCareIcons.checkCircle(20);
    if (type === 'error') icon = window.MediCareIcons.xCircle(20);
    if (type === 'warning') icon = window.MediCareIcons.alertCircle(20);
    if (type === 'info') icon = window.MediCareIcons.shieldCheck(20);

    item.innerHTML = `
      <span style="color: inherit; flex-shrink: 0;">${icon}</span>
      <div class="toast-content">
        <h6 class="toast-title">${type.toUpperCase()}</h6>
        <p class="toast-message">${message}</p>
      </div>
      <button class="btn-icon" style="border: none; background: transparent; padding: 2px;" onclick="this.parentElement.remove()">
        ${window.MediCareIcons.x(14)}
      </button>
    `;

    container.appendChild(item);
    setTimeout(() => {
      if (item.parentElement) item.remove();
    }, 4500);
  };

  // App Initialization
  document.addEventListener('DOMContentLoaded', () => {
    window.renderPublicNav();
    window.appRouter = new AppRouter();
    if (window.storageService && window.storageService.syncAllFromBackend) {
      window.storageService.syncAllFromBackend().then(() => {
        if (window.appRouter) window.appRouter.render();
      });
    }
    if (window.apiService && window.apiService.checkBackendHealth) {
      window.apiService.checkBackendHealth();
    }
  });
})();
