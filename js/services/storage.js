/**
 * MediCare Healthcare SaaS - Persistent LocalStorage Repository
 */
(function() {
  const STORAGE_KEYS = {
    USERS: 'medicare_users_v1',
    DOCTORS: 'medicare_doctors_v1',
    APPOINTMENTS: 'medicare_appointments_v1',
    NOTIFICATIONS: 'medicare_notifications_v1',
    CURRENT_USER: 'medicare_current_user_v1',
    SLOTS: 'medicare_doctor_slots_v1'
  };

  const DEFAULT_USERS = [
    {
      id: 'usr-1',
      name: 'Alex Johnson',
      email: 'alex@medicare.com',
      password: 'patient123',
      phone: '+1 (555) 234-5678',
      role: 'PATIENT',
      avatar: 'AJ',
      gender: 'Male',
      dob: '1992-05-14',
      bloodGroup: 'O+',
      address: '742 Evergreen Terrace, Springfield'
    },
    {
      id: 'usr-2',
      name: 'Dr. Sarah Wilson',
      email: 'dr.wilson@medicare.com',
      password: 'doctor123',
      phone: '+1 (555) 876-5432',
      role: 'DOCTOR',
      doctorId: 'doc-1',
      avatar: 'SW'
    },
    {
      id: 'usr-3',
      name: 'Dr. Robert Vance',
      email: 'admin@medicare.com',
      password: 'admin123',
      phone: '+1 (555) 999-0000',
      role: 'ADMIN',
      avatar: 'RV'
    }
  ];

  // NOTE: Business Rule - Online and Offline appointments must use different doctors!
  // Mode is strictly 'ONLINE' or 'OFFLINE'.
  const DEFAULT_DOCTORS = [
    {
      id: 'doc-1',
      name: 'Dr. Sarah Wilson',
      title: 'MD, FACC - Senior Interventional Cardiologist',
      specialty: 'Cardiology',
      specialtyId: 'cardiology',
      experience: 12,
      rating: 4.9,
      reviewCount: 142,
      fee: 120,
      mode: 'ONLINE', // Exclusively Online
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. Sarah Wilson is an internationally recognized cardiologist specializing in non-invasive telemetry, cardiovascular health, heart failure management, and preventive cardiology through digital monitoring.',
      qualifications: ['MBBS - Johns Hopkins School of Medicine', 'MD Cardiology - Harvard Medical School', 'Fellow, American College of Cardiology (FACC)'],
      hospital: 'MediCare Telehealth Center of Excellence',
      clinicAddress: 'MediCare Virtual Suite 101, Online Consultation Portal',
      phone: '+1 (555) 301-4421',
      nextSlot: 'Today, 02:30 PM',
      totalAppointments: 320
    },
    {
      id: 'doc-2',
      name: 'Dr. Marcus Bennett',
      title: 'MD, FACS - Chief of Clinical Cardiology',
      specialty: 'Cardiology',
      specialtyId: 'cardiology',
      experience: 16,
      rating: 4.8,
      reviewCount: 198,
      fee: 150,
      mode: 'OFFLINE', // Exclusively Offline
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. Marcus Bennett offers over 16 years of in-clinic experience performing physical cardiac stress tests, echocardiograms, and inpatient interventions at St. Luke Memorial.',
      qualifications: ['MD - Columbia University', 'Residency - New York Presbyterian', 'Board Certified Cardiologist'],
      hospital: 'St. Luke Memorial Medical Center',
      clinicAddress: 'Pavilion A, 4th Floor, Suite 402, 120 Medical Mile, New York, NY',
      roomNo: 'Suite 402, Building A',
      phone: '+1 (555) 443-8910',
      nextSlot: 'Tomorrow, 10:00 AM',
      totalAppointments: 412
    },
    {
      id: 'doc-3',
      name: 'Dr. Elena Rostova',
      title: 'MD - Consultant Dermatologist & Aesthetic Specialist',
      specialty: 'Dermatology',
      specialtyId: 'dermatology',
      experience: 9,
      rating: 4.9,
      reviewCount: 114,
      fee: 95,
      mode: 'ONLINE', // Exclusively Online
      status: 'active',
      avatar: 'assets/images/doctor_elena.jpg',
      about: 'Dr. Elena Rostova provides remote high-resolution dermatological evaluations, treating adult acne, rosacea, skin allergies, and personalized skincare regimens through telehealth.',
      qualifications: ['MD Dermatology - Stanford University', 'Board of Aesthetic Dermatology'],
      hospital: 'MediCare Virtual Skin Lab',
      clinicAddress: 'MediCare Telehealth Suite 204, Cloud Clinic',
      phone: '+1 (555) 772-9182',
      nextSlot: 'Today, 04:00 PM',
      totalAppointments: 215
    },
    {
      id: 'doc-4',
      name: 'Dr. David Kim',
      title: 'MD - Clinical Dermatologist & Mohs Surgeon',
      specialty: 'Dermatology',
      specialtyId: 'dermatology',
      experience: 14,
      rating: 4.7,
      reviewCount: 165,
      fee: 135,
      mode: 'OFFLINE', // Exclusively Offline
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. David Kim provides comprehensive in-clinic skin cancer screenings, biopsies, laser therapies, and surgical mole removals in his state-of-the-art downtown clinic.',
      qualifications: ['MD - University of Washington', 'Fellowship - Cleveland Clinic Mohs Surgery'],
      hospital: 'Downtown Aesthetics & Skin Center',
      clinicAddress: '780 Fifth Avenue, Floor 3, Medical Arts Tower, New York, NY',
      roomNo: 'Suite 310',
      phone: '+1 (555) 902-1245',
      nextSlot: 'Tomorrow, 11:30 AM',
      totalAppointments: 280
    },
    {
      id: 'doc-5',
      name: 'Dr. Priya Patel',
      title: 'MD, FAAP - Specialist Pediatrician',
      specialty: 'Pediatrics',
      specialtyId: 'pediatrics',
      experience: 10,
      rating: 4.9,
      reviewCount: 230,
      fee: 100,
      mode: 'ONLINE', // Exclusively Online
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. Priya Patel is a compassionate pediatrician focused on newborn care guidance, child development, seasonal allergy management, and adolescent telehealth.',
      qualifications: ['MD Pediatrics - Northwestern University', 'Fellow, American Academy of Pediatrics'],
      hospital: 'KidsCare Virtual Health Network',
      clinicAddress: 'KidsCare Cloud Pediatric Wing, Suite 10',
      phone: '+1 (555) 334-9021',
      nextSlot: 'Today, 05:00 PM',
      totalAppointments: 390
    },
    {
      id: 'doc-6',
      name: 'Dr. James Chen',
      title: 'MD - Orthopedic Surgeon & Sports Medicine',
      specialty: 'Orthopedics',
      specialtyId: 'orthopedics',
      experience: 16,
      rating: 4.8,
      reviewCount: 185,
      fee: 160,
      mode: 'OFFLINE', // Exclusively Offline
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. James Chen treats complex joint disorders, ACL tears, rotator cuff tears, osteoarthritis, and performs knee/hip joint replacements with physical therapy coordination.',
      qualifications: ['MD - Yale School of Medicine', 'Residency - Hospital for Special Surgery'],
      hospital: 'Metropolitan Bone & Joint Center',
      clinicAddress: '450 Lexington Blvd, Orthopedic Wing B, Floor 2, New York, NY',
      roomNo: 'Clinic Room 205-B',
      phone: '+1 (555) 671-8890',
      nextSlot: 'Wed, 09:30 AM',
      totalAppointments: 340
    },
    {
      id: 'doc-7',
      name: 'Dr. Sophia Martinez',
      title: 'MD, PhD - Neurologist & Headache Specialist',
      specialty: 'Neurology',
      specialtyId: 'neurology',
      experience: 11,
      rating: 4.9,
      reviewCount: 92,
      fee: 140,
      mode: 'ONLINE', // Exclusively Online
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. Sophia Martinez specializes in telehealth migraine protocols, chronic headaches, neurological sleep disorders, and remote epilepsy management.',
      qualifications: ['MD, PhD - UCLA David Geffen School of Medicine', 'Board Certified Neurologist'],
      hospital: 'NeuroCare Tele-Health Hub',
      clinicAddress: 'NeuroCare Virtual Suite 305',
      phone: '+1 (555) 812-4432',
      nextSlot: 'Tomorrow, 01:00 PM',
      totalAppointments: 190
    },
    {
      id: 'doc-8',
      name: 'Dr. Michael Brown',
      title: 'MD - Senior Consultant General Physician',
      specialty: 'General Medicine',
      specialtyId: 'general-medicine',
      experience: 18,
      rating: 4.7,
      reviewCount: 290,
      fee: 85,
      mode: 'OFFLINE', // Exclusively Offline
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
      about: 'Dr. Michael Brown has served the community for nearly two decades, managing hypertension, chronic diabetes, geriatric checkups, and routine clinical screenings.',
      qualifications: ['MD - University of Michigan', 'American Board of Internal Medicine'],
      hospital: 'Central City Community Clinic',
      clinicAddress: '15 Medical Plaza, Suite 108, Ground Floor, New York, NY',
      roomNo: 'Consultation Suite 108',
      phone: '+1 (555) 198-7761',
      nextSlot: 'Today, 03:00 PM',
      totalAppointments: 560
    }
  ];

  const DEFAULT_APPOINTMENTS = [
    {
      id: 'APT-84920',
      patientId: 'usr-1',
      patientName: 'Alex Johnson',
      patientEmail: 'alex@medicare.com',
      patientPhone: '+1 (555) 234-5678',
      doctorId: 'doc-1',
      doctorName: 'Dr. Sarah Wilson',
      doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      specialty: 'Cardiology',
      date: '2026-09-18',
      time: '10:30 AM',
      mode: 'ONLINE',
      status: 'Upcoming',
      fee: 120,
      notes: 'Quarterly cardiovascular checkup & remote BP monitor review.',
      meetingUrl: 'https://medicare.telehealth.live/room/APT-84920',
      createdAt: '2026-09-10T14:30:00Z'
    },
    {
      id: 'APT-82104',
      patientId: 'usr-1',
      patientName: 'Alex Johnson',
      patientEmail: 'alex@medicare.com',
      patientPhone: '+1 (555) 234-5678',
      doctorId: 'doc-2',
      doctorName: 'Dr. Marcus Bennett',
      doctorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
      specialty: 'Cardiology',
      date: '2026-08-12',
      time: '02:00 PM',
      mode: 'OFFLINE',
      status: 'Completed',
      fee: 150,
      notes: 'In-clinic treadmill stress test performed. Cardiac rhythm within normal limits.',
      clinicAddress: 'Pavilion A, 4th Floor, Suite 402, 120 Medical Mile, New York, NY',
      roomNo: 'Suite 402',
      createdAt: '2026-08-05T09:15:00Z'
    },
    {
      id: 'APT-79412',
      patientId: 'usr-1',
      patientName: 'Alex Johnson',
      patientEmail: 'alex@medicare.com',
      patientPhone: '+1 (555) 234-5678',
      doctorId: 'doc-3',
      doctorName: 'Dr. Elena Rostova',
      doctorAvatar: 'assets/images/doctor_elena.jpg',
      specialty: 'Dermatology',
      date: '2026-07-20',
      time: '11:00 AM',
      mode: 'ONLINE',
      status: 'Completed',
      fee: 95,
      notes: 'Seasonal dermatitis consultation. Prescribed topical hydrocortisone ointment.',
      meetingUrl: 'https://medicare.telehealth.live/room/APT-79412',
      createdAt: '2026-07-15T16:00:00Z'
    },
    {
      id: 'APT-75210',
      patientId: 'usr-1',
      patientName: 'Alex Johnson',
      patientEmail: 'alex@medicare.com',
      patientPhone: '+1 (555) 234-5678',
      doctorId: 'doc-8',
      doctorName: 'Dr. Michael Brown',
      doctorAvatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
      specialty: 'General Medicine',
      date: '2026-06-04',
      time: '03:30 PM',
      mode: 'OFFLINE',
      status: 'Cancelled',
      fee: 85,
      notes: 'Patient rescheduled due to work travel conflict.',
      clinicAddress: '15 Medical Plaza, Suite 108, Ground Floor, New York, NY',
      createdAt: '2026-06-01T10:00:00Z'
    },
    // Other appointments for Doctor Portal & Admin stats
    {
      id: 'APT-85011',
      patientId: 'usr-4',
      patientName: 'Emily Watson',
      patientEmail: 'emily.w@example.com',
      patientPhone: '+1 (555) 441-2299',
      doctorId: 'doc-1',
      doctorName: 'Dr. Sarah Wilson',
      doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      specialty: 'Cardiology',
      date: '2026-09-14',
      time: '09:00 AM',
      mode: 'ONLINE',
      status: 'Upcoming',
      fee: 120,
      notes: 'Arrhythmia review and Holter monitoring sync.',
      meetingUrl: 'https://medicare.telehealth.live/room/APT-85011',
      createdAt: '2026-09-11T10:00:00Z'
    },
    {
      id: 'APT-85012',
      patientId: 'usr-5',
      patientName: 'Lucas Gray',
      patientEmail: 'lucas.g@example.com',
      patientPhone: '+1 (555) 662-7711',
      doctorId: 'doc-1',
      doctorName: 'Dr. Sarah Wilson',
      doctorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
      specialty: 'Cardiology',
      date: '2026-09-14',
      time: '11:00 AM',
      mode: 'ONLINE',
      status: 'Upcoming',
      fee: 120,
      notes: 'Initial telehealth consultation for palpitations.',
      meetingUrl: 'https://medicare.telehealth.live/room/APT-85012',
      createdAt: '2026-09-12T08:30:00Z'
    }
  ];

  const DEFAULT_NOTIFICATIONS = [
    {
      id: 'notif-1',
      userId: 'usr-1',
      type: 'confirmed',
      title: 'Appointment Confirmed',
      message: 'Your Online appointment with Dr. Sarah Wilson for Sep 18 at 10:30 AM is confirmed.',
      time: '10 minutes ago',
      read: false
    },
    {
      id: 'notif-2',
      userId: 'usr-1',
      type: 'reminder',
      title: 'Appointment Reminder',
      message: 'Reminder: Upload your latest blood pressure logs before your consultation with Dr. Wilson.',
      time: '2 hours ago',
      read: false
    },
    {
      id: 'notif-3',
      userId: 'usr-1',
      type: 'update',
      title: 'Doctor Availability Updated',
      message: 'Dr. Elena Rostova has opened 4 new weekend telehealth consultation slots.',
      time: '1 day ago',
      read: true
    },
    {
      id: 'notif-4',
      userId: 'usr-1',
      type: 'completed',
      title: 'Consultation Summary Ready',
      message: 'Dr. Marcus Bennett uploaded clinical notes for your visit on Aug 12.',
      time: '2 weeks ago',
      read: true
    }
  ];

  class StorageService {
    constructor() {
      this.init();
    }

    init() {
      // Validate authentication session on startup:
      // A new or logged-out user must NEVER automatically restore a previous demo session on first load!
      if (!sessionStorage.getItem('medicare_session_active')) {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        localStorage.removeItem('medicare_jwt_token');
      } else {
        const token = localStorage.getItem('medicare_jwt_token');
        if (!token || token.length < 10) {
          localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
          sessionStorage.removeItem('medicare_session_active');
        }
      }

      if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.DOCTORS)) {
        localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(DEFAULT_DOCTORS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
        localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
        localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
      }
      // Clean up any stale doctor avatars in existing localStorage
      this.sanitizeStoredData();
    }

    sanitizeStoredData() {
      try {
        const docs = JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCTORS) || '[]');
        let docsChanged = false;
        docs.forEach(d => {
          if (d.id === 'doc-3' || (d.avatar && d.avatar.includes('photo-1594824813689'))) {
            d.avatar = 'assets/images/doctor_elena.jpg';
            docsChanged = true;
          }
        });
        if (docsChanged) {
          localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(docs));
        }

        const apts = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
        let aptsChanged = false;
        apts.forEach(a => {
          if (a.doctorId === 'doc-3' || (a.doctorAvatar && a.doctorAvatar.includes('photo-1594824813689'))) {
            a.doctorAvatar = 'assets/images/doctor_elena.jpg';
            aptsChanged = true;
          }
        });
        if (aptsChanged) {
          localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(apts));
        }
      } catch (e) {
        // Safe ignore
      }
    }

    getUsers() {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    }

    saveUsers(users) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    getCurrentUser() {
      // Validate authentication session: user is only authenticated if a real JWT token is present
      // AND the session was actively established in this browser session (not an old demo auto-restore)
      if (!sessionStorage.getItem('medicare_session_active')) {
        return null;
      }
      const token = localStorage.getItem('medicare_jwt_token');
      if (!token || token.length < 10) {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        sessionStorage.removeItem('medicare_session_active');
        return null;
      }
      try {
        const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER) || 'null');
        if (!user || !user.email) return null;
        return user;
      } catch (e) {
        return null;
      }
    }

    setCurrentUser(user) {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      }
    }

    getDoctors() {
      const doctors = JSON.parse(localStorage.getItem(STORAGE_KEYS.DOCTORS) || '[]');
      doctors.forEach(d => {
        if (d.id === 'doc-3' || (d.avatar && d.avatar.includes('photo-1594824813689'))) {
          d.avatar = 'assets/images/doctor_elena.jpg';
        }
      });
      return doctors;
    }

    saveDoctors(doctors) {
      if (Array.isArray(doctors)) {
        doctors.forEach(d => {
          if (d.id === 'doc-3' || (d.avatar && d.avatar.includes('photo-1594824813689'))) {
            d.avatar = 'assets/images/doctor_elena.jpg';
          }
        });
      }
      localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
    }

    getDoctorById(id) {
      const doctors = this.getDoctors();
      return doctors.find(d => d.id === id);
    }

    getAppointments() {
      const appointments = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPOINTMENTS) || '[]');
      appointments.forEach(a => {
        if (a.doctorId === 'doc-3' || (a.doctorAvatar && a.doctorAvatar.includes('photo-1594824813689'))) {
          a.doctorAvatar = 'assets/images/doctor_elena.jpg';
        }
      });
      return appointments;
    }

    saveAppointments(appointments) {
      if (Array.isArray(appointments)) {
        appointments.forEach(a => {
          if (a.doctorId === 'doc-3' || (a.doctorAvatar && a.doctorAvatar.includes('photo-1594824813689'))) {
            a.doctorAvatar = 'assets/images/doctor_elena.jpg';
          }
        });
      }
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
    }

    addAppointment(appointment) {
      const appointments = this.getAppointments();
      appointments.unshift(appointment);
      this.saveAppointments(appointments);
      return appointment;
    }

    updateAppointment(id, updates) {
      const appointments = this.getAppointments();
      const idx = appointments.findIndex(a => a.id === id);
      if (idx !== -1) {
        appointments[idx] = { ...appointments[idx], ...updates };
        this.saveAppointments(appointments);
        return appointments[idx];
      }
      return null;
    }

    getNotifications(userId) {
      const notifs = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]');
      if (userId) {
        return notifs.filter(n => n.userId === userId);
      }
      return notifs;
    }

    addNotification(notification) {
      const notifs = this.getNotifications();
      notifs.unshift({
        id: 'notif-' + Date.now(),
        time: 'Just now',
        read: false,
        ...notification
      });
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    }

    markNotificationRead(id) {
      const notifs = this.getNotifications();
      const updated = notifs.map(n => n.id === id ? { ...n, read: true } : n);
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
    }

    markAllNotificationsRead() {
      const notifs = this.getNotifications();
      const updated = notifs.map(n => ({ ...n, read: true }));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
    }

    async syncAllFromBackend() {
      try {
        if (!window.apiService) return;
        const [docsRes, aptsRes, usersRes] = await Promise.allSettled([
          window.apiService.getDoctors(),
          window.apiService.getAppointments(),
          window.apiService.getUsers()
        ]);
        if (docsRes.status === 'fulfilled' && docsRes.value && docsRes.value.data) {
          this.saveDoctors(docsRes.value.data);
        }
        if (aptsRes.status === 'fulfilled' && aptsRes.value && aptsRes.value.data) {
          this.saveAppointments(aptsRes.value.data);
        }
        if (usersRes.status === 'fulfilled' && usersRes.value && usersRes.value.data) {
          this.saveUsers(usersRes.value.data);
        }
        return true;
      } catch (e) {
        console.warn('Sync from backend failed, using local cache:', e);
        return false;
      }
    }

    resetToDemoDefaults() {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(DEFAULT_USERS));
      localStorage.setItem(STORAGE_KEYS.DOCTORS, JSON.stringify(DEFAULT_DOCTORS));
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
      localStorage.removeItem('medicare_jwt_token');
    }
  }

  window.storageService = new StorageService();
})();
