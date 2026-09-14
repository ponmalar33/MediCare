/**
 * MediCare - Spring Boot REST API Service Layer (Backend Authoritative)
 * 
 * Communicates directly with the Java Spring Boot REST API server on port 8080.
 * Login, Doctors, Slots, Appointments, Analytics, and Users are all stored in
 * and retrieved from the backend database.
 */
(function() {
  const API_CONFIG = {
    // Java Spring Boot REST API server address:
    BASE_URL: 'http://localhost:8080/api/v1',
    // Set to true - Spring Boot backend is the primary source of truth:
    USE_BACKEND_SERVER: true,
    SIMULATED_LATENCY_MS: 40
  };

  class ApiClient {
    constructor() {
      this.token = localStorage.getItem('medicare_jwt_token') || '';
      this.isBackendOnline = true;
    }

    setToken(token) {
      this.token = token;
      if (token) {
        localStorage.setItem('medicare_jwt_token', token);
      } else {
        localStorage.removeItem('medicare_jwt_token');
      }
    }

    getHeaders() {
      const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      };
      if (this.token) {
        headers['Authorization'] = `Bearer ${this.token}`;
      }
      return headers;
    }

    async delay() {
      if (API_CONFIG.SIMULATED_LATENCY_MS > 0) {
        await new Promise(resolve => setTimeout(resolve, API_CONFIG.SIMULATED_LATENCY_MS));
      }
    }

    async checkBackendHealth() {
      try {
        const res = await fetch(`${API_CONFIG.BASE_URL}/admin/analytics/summary`, {
          method: 'GET',
          headers: this.getHeaders()
        });
        this.isBackendOnline = res.ok;
        return { online: res.ok, url: API_CONFIG.BASE_URL };
      } catch (err) {
        this.isBackendOnline = false;
        return { online: false, url: API_CONFIG.BASE_URL, error: err.message };
      }
    }

    // ==========================================
    // 1. AUTHENTICATION & USERS (POST /api/v1/auth/...)
    // ==========================================
    async login(email, password) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/auth/login`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify({ email, password })
          });
          if (res.ok) {
            const data = await res.json();
            if (data.data && data.data.token) this.setToken(data.data.token);
            if (data.data && data.data.user) {
              window.storageService.setCurrentUser(data.data.user);
            }
            this.isBackendOnline = true;
            return data;
          } else {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Login failed');
          }
        } catch (backendErr) {
          console.warn('Backend login error, falling back to local session:', backendErr);
        }
      }

      // Local fallback if backend is momentarily unreachable
      const users = window.storageService.getUsers();
      let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (!user) {
        const namePart = email.split('@')[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        user = {
          id: 'usr-' + (users.length + 1),
          name: formattedName,
          email: email,
          password: password || '123456',
          phone: '+1 (555) 234-5678',
          role: email.toLowerCase().includes('doctor') || email.toLowerCase().includes('dr.') ? 'DOCTOR' : (email.toLowerCase().includes('admin') ? 'ADMIN' : 'PATIENT'),
          avatar: formattedName.slice(0, 2).toUpperCase()
        };
        users.push(user);
        window.storageService.saveUsers(users);
      }
      window.storageService.setCurrentUser(user);
      return { success: true, data: { user, token: 'demo-token' }, message: 'Logged in' };
    }

    async register(userData) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/auth/register`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(userData)
          });
          if (res.ok) {
            const data = await res.json();
            if (data.data && data.data.token) this.setToken(data.data.token);
            if (data.data && data.data.user) {
              window.storageService.setCurrentUser(data.data.user);
            }
            this.isBackendOnline = true;
            return data;
          } else {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.message || 'Registration failed');
          }
        } catch (backendErr) {
          console.warn('Backend register error:', backendErr);
          throw backendErr;
        }
      }

      return { success: true, data: { user: userData, token: 'token' } };
    }

    async getCurrentUser() {
      await this.delay();
      const user = window.storageService.getCurrentUser();
      return { success: true, data: user };
    }

    async getUsers(role = null) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          let url = `${API_CONFIG.BASE_URL}/users`;
          if (role && role !== 'all') url += `?role=${encodeURIComponent(role)}`;
          const res = await fetch(url, { method: 'GET', headers: this.getHeaders() });
          if (res.ok) {
            const data = await res.json();
            this.isBackendOnline = true;
            return data;
          }
        } catch (err) {
          console.warn('Backend getUsers error:', err);
        }
      }

      let users = window.storageService.getUsers();
      if (role && role !== 'all') users = users.filter(u => u.role === role);
      return { success: true, count: users.length, data: users };
    }

    async updateProfile(userId, profileData) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/users/${userId}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(profileData)
          });
          if (res.ok) {
            const data = await res.json();
            if (data.data) window.storageService.setCurrentUser(data.data);
            this.isBackendOnline = true;
            return data;
          }
        } catch (err) {
          console.warn('Backend updateProfile error:', err);
        }
      }

      const users = window.storageService.getUsers();
      const idx = users.findIndex(u => u.id === userId);
      if (idx !== -1) {
        users[idx] = { ...users[idx], ...profileData };
        window.storageService.saveUsers(users);
        window.storageService.setCurrentUser(users[idx]);
        return { success: true, data: users[idx] };
      }
      throw new Error('User not found.');
    }

    // ==========================================
    // 2. DOCTORS (GET /api/v1/doctors)
    // ==========================================
    async getDoctors(filters = {}) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const params = new URLSearchParams();
          if (filters.specialty && filters.specialty !== 'all') params.append('specialty', filters.specialty);
          if (filters.mode && filters.mode !== 'all') params.append('mode', filters.mode);
          if (filters.search) params.append('search', filters.search);

          const url = `${API_CONFIG.BASE_URL}/doctors${params.toString() ? '?' + params.toString() : ''}`;
          const res = await fetch(url, { method: 'GET', headers: this.getHeaders() });
          if (res.ok) {
            const json = await res.json();
            let docs = json.data || [];

            if (filters.maxFee) {
              docs = docs.filter(d => d.fee <= filters.maxFee);
            }
            if (filters.minRating) {
              docs = docs.filter(d => d.rating >= filters.minRating);
            }

            // Sync to local cache
            window.storageService.saveDoctors(json.data);
            this.isBackendOnline = true;
            return { success: true, count: docs.length, data: docs };
          }
        } catch (err) {
          console.warn('Backend getDoctors error, falling back to local cache:', err);
        }
      }

      // Fallback
      let doctors = window.storageService.getDoctors();
      if (filters.specialty && filters.specialty !== 'all') {
        doctors = doctors.filter(d => d.specialtyId === filters.specialty || d.specialty.toLowerCase() === filters.specialty.toLowerCase());
      }
      if (filters.mode && filters.mode !== 'all') {
        doctors = doctors.filter(d => d.mode === filters.mode);
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        doctors = doctors.filter(d => 
          d.name.toLowerCase().includes(query) ||
          d.specialty.toLowerCase().includes(query) ||
          (d.hospital && d.hospital.toLowerCase().includes(query))
        );
      }
      if (filters.maxFee) doctors = doctors.filter(d => d.fee <= filters.maxFee);
      if (filters.minRating) doctors = doctors.filter(d => d.rating >= filters.minRating);

      return { success: true, count: doctors.length, data: doctors };
    }

    async getDoctorById(id) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/doctors/${id}`, {
            method: 'GET',
            headers: this.getHeaders()
          });
          if (res.ok) {
            const json = await res.json();
            this.isBackendOnline = true;
            return json;
          }
        } catch (err) {
          console.warn('Backend getDoctorById error:', err);
        }
      }

      const doctor = window.storageService.getDoctorById(id);
      if (!doctor) throw new Error(`Doctor with ID ${id} not found.`);
      return { success: true, data: doctor };
    }

    async updateDoctorStatus(id, status) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/doctors/${id}/status`, {
            method: 'PATCH',
            headers: this.getHeaders(),
            body: JSON.stringify({ status })
          });
          if (res.ok) {
            const json = await res.json();
            // Update local cache
            const doctors = window.storageService.getDoctors();
            const idx = doctors.findIndex(d => d.id === id);
            if (idx !== -1) {
              doctors[idx].status = status;
              window.storageService.saveDoctors(doctors);
            }
            this.isBackendOnline = true;
            return json;
          }
        } catch (err) {
          console.warn('Backend updateDoctorStatus error:', err);
        }
      }

      const doctors = window.storageService.getDoctors();
      const idx = doctors.findIndex(d => d.id === id);
      if (idx !== -1) {
        doctors[idx].status = status;
        window.storageService.saveDoctors(doctors);
        return { success: true, data: doctors[idx] };
      }
      throw new Error('Doctor not found');
    }

    // ==========================================
    // 3. APPOINTMENT SLOTS & AVAILABILITY
    // ==========================================
    async getDoctorSlots(doctorId, date, mode) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const url = `${API_CONFIG.BASE_URL}/doctors/${doctorId}/slots?date=${encodeURIComponent(date)}`;
          const res = await fetch(url, { method: 'GET', headers: this.getHeaders() });
          if (res.ok) {
            const json = await res.json();
            this.isBackendOnline = true;
            return json;
          }
        } catch (err) {
          console.warn('Backend getDoctorSlots error:', err);
        }
      }

      // Fallback
      const baseSlots = [
        '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
        '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM', 
        '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
      ];
      const appointments = window.storageService.getAppointments();
      const bookedOnDate = appointments
        .filter(a => a.doctorId === doctorId && a.date === date && a.status !== 'Cancelled')
        .map(a => a.time);

      return {
        success: true,
        data: baseSlots.map(time => ({
          time,
          isBooked: bookedOnDate.includes(time),
          isAvailable: !bookedOnDate.includes(time)
        }))
      };
    }

    // ==========================================
    // 4. APPOINTMENT CRUD (POST /api/v1/appointments)
    // ==========================================
    async createAppointment(bookingPayload) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/appointments`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(bookingPayload)
          });
          const json = await res.json();
          if (res.ok && json.success) {
            // Update cache
            window.storageService.addAppointment(json.data);
            this.isBackendOnline = true;
            return json;
          } else {
            throw new Error(json.message || 'Booking rejected by server');
          }
        } catch (err) {
          console.warn('Backend createAppointment error:', err);
          throw err;
        }
      }

      // Fallback
      const aptId = 'APT-' + Math.floor(10000 + Math.random() * 90000);
      const doctor = window.storageService.getDoctorById(bookingPayload.doctorId);
      const newAppointment = {
        id: aptId,
        patientId: bookingPayload.patientId,
        patientName: bookingPayload.patientName,
        patientEmail: bookingPayload.patientEmail,
        patientPhone: bookingPayload.patientPhone || '+1 (555) 000-0000',
        doctorId: doctor ? doctor.id : bookingPayload.doctorId,
        doctorName: doctor ? doctor.name : bookingPayload.doctorName,
        doctorAvatar: doctor ? doctor.avatar : '',
        specialty: doctor ? doctor.specialty : bookingPayload.specialty,
        date: bookingPayload.date,
        time: bookingPayload.time,
        mode: bookingPayload.mode,
        status: 'Upcoming',
        fee: doctor ? doctor.fee : 120,
        notes: bookingPayload.notes || 'Routine consultation.',
        meetingUrl: bookingPayload.mode === 'ONLINE' ? `https://medicare.telehealth.live/room/${aptId}` : null,
        clinicAddress: bookingPayload.mode === 'OFFLINE' ? (doctor ? doctor.clinicAddress : null) : null,
        roomNo: bookingPayload.mode === 'OFFLINE' ? (doctor ? doctor.roomNo : 'Suite 101') : null,
        createdAt: new Date().toISOString()
      };
      window.storageService.addAppointment(newAppointment);
      return { success: true, data: newAppointment, message: 'Appointment scheduled successfully!' };
    }

    async getAppointments(filters = {}) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const params = new URLSearchParams();
          if (filters.patientId) params.append('patientId', filters.patientId);
          if (filters.doctorId) params.append('doctorId', filters.doctorId);
          if (filters.status && filters.status !== 'all') params.append('status', filters.status);
          if (filters.mode && filters.mode !== 'all') params.append('mode', filters.mode);

          const url = `${API_CONFIG.BASE_URL}/appointments${params.toString() ? '?' + params.toString() : ''}`;
          const res = await fetch(url, { method: 'GET', headers: this.getHeaders() });
          if (res.ok) {
            const json = await res.json();
            this.isBackendOnline = true;
            return json;
          }
        } catch (err) {
          console.warn('Backend getAppointments error:', err);
        }
      }

      let appointments = window.storageService.getAppointments();
      if (filters.patientId) appointments = appointments.filter(a => a.patientId === filters.patientId);
      if (filters.doctorId) appointments = appointments.filter(a => a.doctorId === filters.doctorId);
      if (filters.status && filters.status !== 'all') appointments = appointments.filter(a => a.status.toLowerCase() === filters.status.toLowerCase());
      if (filters.mode && filters.mode !== 'all') appointments = appointments.filter(a => a.mode === filters.mode);

      return { success: true, count: appointments.length, data: appointments };
    }

    async updateAppointmentStatus(id, newStatus) {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/appointments/${id}/status`, {
            method: 'PATCH',
            headers: this.getHeaders(),
            body: JSON.stringify({ status: newStatus })
          });
          if (res.ok) {
            const json = await res.json();
            window.storageService.updateAppointment(id, { status: newStatus });
            this.isBackendOnline = true;
            return json;
          }
        } catch (err) {
          console.warn('Backend updateAppointmentStatus error:', err);
        }
      }

      const updated = window.storageService.updateAppointment(id, { status: newStatus });
      if (!updated) throw new Error('Appointment not found.');
      return { success: true, data: updated };
    }

    // ==========================================
    // 5. ADMIN & DOCTOR ANALYTICS (GET /api/v1/admin/...)
    // ==========================================
    async getAnalytics(period = '7days') {
      await this.delay();

      if (API_CONFIG.USE_BACKEND_SERVER) {
        try {
          const res = await fetch(`${API_CONFIG.BASE_URL}/admin/analytics/summary`, {
            method: 'GET',
            headers: this.getHeaders()
          });
          if (res.ok) {
            const json = await res.json();
            this.isBackendOnline = true;
            return json;
          }
        } catch (err) {
          console.warn('Backend getAnalytics error:', err);
        }
      }

      // Fallback calculation
      const doctors = window.storageService.getDoctors();
      const appointments = window.storageService.getAppointments();
      const users = window.storageService.getUsers();

      return {
        success: true,
        data: {
          kpis: {
            totalDoctors: doctors.length,
            totalPatients: users.filter(u => u.role === 'PATIENT').length,
            totalAppointments: appointments.length,
            onlineCount: appointments.filter(a => a.mode === 'ONLINE').length,
            offlineCount: appointments.filter(a => a.mode === 'OFFLINE').length,
            upcomingCount: appointments.filter(a => a.status === 'Upcoming').length,
            completedCount: appointments.filter(a => a.status === 'Completed').length,
            cancelledCount: appointments.filter(a => a.status === 'Cancelled').length,
            noshowCount: appointments.filter(a => a.status === 'No-show').length,
            totalRevenue: appointments.filter(a => a.status !== 'Cancelled').reduce((sum, a) => sum + (a.fee || 0), 0)
          },
          period
        }
      };
    }
  }

  window.apiService = new ApiClient();
})();
