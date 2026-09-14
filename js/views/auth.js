/**
 * MediCare - Split-Screen Login & Registration Views
 */
(function() {
  function renderLoginPage() {
    return `
      <div class="auth-wrapper">
        <!-- Left Healthcare Visual Side -->
        <div class="auth-visual-side">
          <img src="assets/images/auth.jpg" alt="Healthcare Consultation" class="auth-visual-img" />
          <div class="auth-visual-overlay"></div>

          <div class="auth-visual-content">
            <div class="flex items-center gap-2 mb-4">
              ${window.MediCareIcons.logo(36)}
              <span style="font-size: 1.5rem; font-weight: 800; color: #ffffff;">MediCare</span>
            </div>
            <span class="badge" style="background: rgba(45, 212, 191, 0.2); color: #2dd4bf; border: 1px solid rgba(45, 212, 191, 0.4);">
              Secure Health Cloud
            </span>
          </div>

          <div class="auth-visual-content">
            <blockquote style="font-size: 1.35rem; font-weight: 600; line-height: 1.4; margin-bottom: 16px; color: #f8fafc;">
              "The highest quality of care starts with immediate, intelligent connection between patient and physician."
            </blockquote>
            <p style="font-size: 0.85rem; color: #94a3b8;">
              — Dr. Sarah Wilson, Senior Interventional Cardiologist
            </p>
          </div>
        </div>

        <!-- Right Form Side -->
        <div class="auth-form-side">
          <div class="auth-card">
            <div class="mb-6">
              <h2 style="font-size: 1.85rem; font-weight: 800; color: var(--text-navy); margin-bottom: 6px;">
                Welcome Back
              </h2>
              <p class="text-sm text-muted">Sign in to access your appointments and care records.</p>
            </div>


            <form id="login-form" onsubmit="window.handleLoginSubmit(event)">
              <!-- Email -->
              <div class="form-group">
                <label class="input-label" for="login-email">Email Address</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.mail(16)}</span>
                  <input type="email" id="login-email" class="input-control has-left-icon" placeholder="e.g. yourname@gmail.com" required value="" />
                </div>
              </div>

              <!-- Password -->
              <div class="form-group">
                <div class="flex items-center justify-between">
                  <label class="input-label" for="login-password">Password</label>
                  <a href="#" onclick="alert('Password reset instructions sent to your email.'); return false;" class="text-xs font-semibold text-primary">Forgot password?</a>
                </div>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.lock(16)}</span>
                  <input type="password" id="login-password" class="input-control has-left-icon has-right-icon" placeholder="Enter your password" required value="" />
                  <button type="button" class="input-icon-right" onclick="window.togglePasswordVisibility('login-password')">
                    ${window.MediCareIcons.eye(16)}
                  </button>
                </div>
              </div>

              <!-- Remember Me -->
              <div class="flex items-center justify-between mb-5">
                <label class="flex items-center gap-2 text-xs font-medium text-muted" style="cursor: pointer;">
                  <input type="checkbox" id="login-remember" checked />
                  <span>Remember this device</span>
                </label>
              </div>

              <!-- Submit -->
              <button type="submit" class="btn btn-primary w-full btn-lg mb-4" id="btn-login-submit">
                Sign In
              </button>

              <div class="text-center text-xs text-muted">
                Don't have an account? 
                <a href="#" onclick="window.appRouter.navigate('register'); return false;" class="font-bold text-primary">Create Account</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  function renderRegisterPage() {
    return `
      <div class="auth-wrapper">
        <!-- Left Healthcare Visual Side -->
        <div class="auth-visual-side">
          <img src="assets/images/auth.jpg" alt="Healthcare Consultation" class="auth-visual-img" />
          <div class="auth-visual-overlay"></div>

          <div class="auth-visual-content">
            <div class="flex items-center gap-2 mb-4">
              ${window.MediCareIcons.logo(36)}
              <span style="font-size: 1.5rem; font-weight: 800; color: #ffffff;">MediCare</span>
            </div>
            <span class="badge" style="background: rgba(45, 212, 191, 0.2); color: #2dd4bf; border: 1px solid rgba(45, 212, 191, 0.4);">
              Patient Registration
            </span>
          </div>

          <div class="auth-visual-content">
            <h3 style="color: #ffffff; margin-bottom: 12px;">Join over 10,000 satisfied patients</h3>
            <p style="color: #94a3b8; font-size: 0.9rem; line-height: 1.5;">
              Create your secure MediCare account in 60 seconds. Instant appointments, telemetry access, and prescriptions in one centralized hub.
            </p>
          </div>
        </div>

        <!-- Right Form Side -->
        <div class="auth-form-side">
          <div class="auth-card">
            <div class="mb-5">
              <h2 style="font-size: 1.85rem; font-weight: 800; color: var(--text-navy); margin-bottom: 6px;">
                Create Your Account
              </h2>
              <p class="text-sm text-muted">Please fill in your personal details to register.</p>
            </div>

            <form id="register-form" onsubmit="window.handleRegisterSubmit(event)">
              <!-- Full Name -->
              <div class="form-group">
                <label class="input-label" for="reg-name">Full Name</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.user(16)}</span>
                  <input type="text" id="reg-name" class="input-control has-left-icon" placeholder="e.g. Jessica Williams" required />
                </div>
              </div>

              <!-- Email -->
              <div class="form-group">
                <label class="input-label" for="reg-email">Email Address</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.mail(16)}</span>
                  <input type="email" id="reg-email" class="input-control has-left-icon" placeholder="jessica@example.com" required />
                </div>
              </div>

              <!-- Phone -->
              <div class="form-group">
                <label class="input-label" for="reg-phone">Phone Number</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.phone(16)}</span>
                  <input type="tel" id="reg-phone" class="input-control has-left-icon" placeholder="+1 (555) 000-0000" required />
                </div>
              </div>

              <!-- Password with Strength Indicator -->
              <div class="form-group">
                <label class="input-label" for="reg-password">Password</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.lock(16)}</span>
                  <input type="password" id="reg-password" class="input-control has-left-icon has-right-icon" placeholder="Minimum 8 characters" required oninput="window.updatePasswordStrength(this.value)" />
                  <button type="button" class="input-icon-right" onclick="window.togglePasswordVisibility('reg-password')">
                    ${window.MediCareIcons.eye(16)}
                  </button>
                </div>
                <!-- Strength Indicator -->
                <div class="password-strength-container">
                  <div class="password-strength-bar">
                    <div id="pwd-strength-fill" class="password-strength-fill" style="width: 0%; background-color: #ef4444;"></div>
                  </div>
                  <div class="flex justify-between text-xs text-muted">
                    <span id="pwd-strength-text">Password strength</span>
                    <span>Min 8 chars, 1 number</span>
                  </div>
                </div>
              </div>

              <!-- Confirm Password -->
              <div class="form-group">
                <label class="input-label" for="reg-confirm">Confirm Password</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${window.MediCareIcons.lock(16)}</span>
                  <input type="password" id="reg-confirm" class="input-control has-left-icon" placeholder="Repeat your password" required />
                </div>
              </div>

              <!-- Submit -->
              <button type="submit" class="btn btn-primary w-full btn-lg mb-4" id="btn-register-submit">
                Register as Patient
              </button>

              <div class="text-center text-xs text-muted">
                Already registered? 
                <a href="#" onclick="window.appRouter.navigate('login'); return false;" class="font-bold text-primary">Log In</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  // Global helper functions
  window.fillLoginForm = function(email, password) {
    const emailInput = document.getElementById('login-email');
    const pwdInput = document.getElementById('login-password');
    if (emailInput && pwdInput) {
      emailInput.value = email;
      pwdInput.value = password;
      window.showToast('Credentials filled for expo testing.', 'info');
    }
  };

  window.togglePasswordVisibility = function(inputId) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  };

  window.updatePasswordStrength = function(val) {
    const fill = document.getElementById('pwd-strength-fill');
    const text = document.getElementById('pwd-strength-text');
    if (!fill || !text) return;

    let score = 0;
    if (val.length >= 6) score += 25;
    if (val.length >= 8) score += 25;
    if (/[0-9]/.test(val)) score += 25;
    if (/[^A-Za-z0-9]/.test(val)) score += 25;

    fill.style.width = score + '%';
    if (score <= 25) {
      fill.style.backgroundColor = '#ef4444';
      text.textContent = 'Weak password';
      text.style.color = '#ef4444';
    } else if (score <= 50) {
      fill.style.backgroundColor = '#f59e0b';
      text.textContent = 'Medium strength';
      text.style.color = '#f59e0b';
    } else if (score <= 75) {
      fill.style.backgroundColor = '#0d9488';
      text.textContent = 'Good password';
      text.style.color = '#0d9488';
    } else {
      fill.style.backgroundColor = '#16a34a';
      text.textContent = 'Strong password';
      text.style.color = '#16a34a';
    }
  };

  window.renderLoginPage = renderLoginPage;
  window.renderRegisterPage = renderRegisterPage;
})();
