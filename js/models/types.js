/**
 * MediCare Healthcare SaaS - Core Types & Enums
 */
const ROLES = {
  PATIENT: 'PATIENT',
  DOCTOR: 'DOCTOR',
  ADMIN: 'ADMIN'
};

const APPOINTMENT_MODES = {
  ONLINE: 'ONLINE',
  OFFLINE: 'OFFLINE'
};

const APPOINTMENT_STATUS = {
  UPCOMING: 'Upcoming',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
  NOSHOW: 'No-show'
};

const SPECIALTIES = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Heart and cardiovascular system care, ECG, hypertension management',
    doctorCount: 4,
    icon: 'heart-pulse'
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    description: 'Skin health, acne, eczema, cosmetic treatments and skin surgery',
    doctorCount: 3,
    icon: 'sparkles'
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Brain, spinal cord, migraine treatment, and nervous disorders',
    doctorCount: 3,
    icon: 'brain'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Comprehensive medical care for infants, children, and adolescents',
    doctorCount: 4,
    icon: 'baby'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Bones, joints, sports injuries, fractures, and spinal alignment',
    doctorCount: 3,
    icon: 'bone'
  },
  {
    id: 'general-medicine',
    name: 'General Medicine',
    description: 'Primary care, fever, diabetes management, and routine health checks',
    doctorCount: 5,
    icon: 'stethoscope'
  },
  {
    id: 'ent',
    name: 'ENT Specialist',
    description: 'Ear, nose, throat diagnostics, sinus relief, and hearing care',
    doctorCount: 2,
    icon: 'ear'
  },
  {
    id: 'dentistry',
    name: 'Dentistry',
    description: 'Oral hygiene, root canals, dental implants, and orthodontics',
    doctorCount: 3,
    icon: 'smile'
  }
];

window.MediCareTypes = {
  ROLES,
  APPOINTMENT_MODES,
  APPOINTMENT_STATUS,
  SPECIALTIES
};
