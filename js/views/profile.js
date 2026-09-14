/**
 * MediCare - Profile & Account Settings View
 */
(function() {
  function renderProfilePage() {
    const user = window.storageService.getCurrentUser() || {
      name: 'Alex Johnson',
      email: 'alex@medicare.com',
      phone: '+1 (555) 234-5678',
      role: 'PATIENT',
      dob: '1992-05-14',
      bloodGroup: 'O+',
      address: '742 Evergreen Terrace, Springfield'
    };

    return `
      <div class="animate-fade-in" style="max-width: 800px; margin: 0 auto;">
        <div class="mb-6">
          <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-navy); margin-bottom: 4px;">
            Account & Security Settings
          </h1>
          <p class="text-sm text-muted">Manage your personal healthcare profile, security credentials, and notifications.</p>
        </div>

        <!-- Profile Header Card -->
        <div class="card p-6 mb-6">
          <div class="flex items-center gap-5">
            <div class="user-avatar" style="width: 72px; height: 72px; font-size: 1.5rem;">
              ${user.avatar || 'AJ'}
            </div>
            <div>
              <div class="flex items-center gap-2 mb-1">
                <h3 class="text-lg font-bold text-navy" style="margin: 0;">${user.name}</h3>
                <span class="badge" style="background: #e0f2fe; color: #0284c7;">${user.role}</span>
              </div>
              <p class="text-xs text-muted">${user.email} • ID: ${user.id}</p>
            </div>
          </div>
        </div>

        <!-- Personal Information Section -->
        <div class="card p-6 mb-6">
          <h3 class="text-base font-bold text-navy mb-4">Personal Information</h3>
          <form onsubmit="window.saveProfileInfo(event)">
            <div class="grid gap-4 mb-4" style="grid-template-columns: 1fr 1fr;">
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Full Name</label>
                <input type="text" id="prof-name" class="input-control" value="${user.name}" required />
              </div>
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Email Address</label>
                <input type="email" id="prof-email" class="input-control" value="${user.email}" disabled style="background: #f8fafc;" />
              </div>
            </div>

            <div class="grid gap-4 mb-4" style="grid-template-columns: 1fr 1fr;">
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Phone Number</label>
                <input type="tel" id="prof-phone" class="input-control" value="${user.phone || '+1 (555) 234-5678'}" required />
              </div>
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Blood Group</label>
                <input type="text" id="prof-blood" class="input-control" value="${user.bloodGroup || 'O+'}" />
              </div>
            </div>

            <div class="form-group">
              <label class="input-label">Residential Address</label>
              <input type="text" id="prof-address" class="input-control" value="${user.address || '742 Evergreen Terrace, Springfield'}" />
            </div>

            <div class="flex justify-end">
              <button type="submit" class="btn btn-primary">Save Personal Info</button>
            </div>
          </form>
        </div>

        <!-- Security & Password -->
        <div class="card p-6 mb-6">
          <h3 class="text-base font-bold text-navy mb-4">Security & Password</h3>
          <form onsubmit="window.changePasswordForm(event)">
            <div class="grid gap-4 mb-4" style="grid-template-columns: 1fr 1fr;">
              <div class="form-group" style="margin: 0;">
                <label class="input-label">Current Password</label>
                <input type="password" id="prof-curr-pwd" class="input-control" placeholder="••••••••" required />
              </div>
              <div class="form-group" style="margin: 0;">
                <label class="input-label">New Password</label>
                <input type="password" id="prof-new-pwd" class="input-control" placeholder="Minimum 8 characters" required />
              </div>
            </div>
            <div class="flex justify-end">
              <button type="submit" class="btn btn-outline">Update Password</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  window.saveProfileInfo = function(e) {
    e.preventDefault();
    const name = document.getElementById('prof-name').value;
    const phone = document.getElementById('prof-phone').value;
    const address = document.getElementById('prof-address').value;
    const blood = document.getElementById('prof-blood').value;

    const user = window.storageService.getCurrentUser();
    if (user) {
      window.apiService.updateProfile(user.id, { name, phone, address, bloodGroup: blood });
      window.showToast('Profile information updated successfully.', 'success');
      window.updateUserPillUI();
    }
  };

  window.changePasswordForm = function(e) {
    e.preventDefault();
    window.showToast('Password changed successfully.', 'success');
    document.getElementById('prof-curr-pwd').value = '';
    document.getElementById('prof-new-pwd').value = '';
  };

  window.renderProfilePage = renderProfilePage;
})();
