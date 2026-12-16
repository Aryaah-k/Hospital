import {
  HeartPulse,
  Baby,
  Brain,
  Bone,
  Eye,
  Stethoscope,
  Clock,
  MapPin,
  ClipboardList,
} from 'lucide-react'

export const HOSPITAL_NAME = 'CityCare Hospital'
export const HOSPITAL_PHONE = '+1 (555) 234-5678'
export const HOSPITAL_ADDRESS = '120 Wellness Avenue, Springfield'
export const HOSPITAL_HOURS = 'Mon – Sat: 8:00 AM – 8:00 PM'

export const NAV_LINKS = [
  { label: 'Departments', href: '#departments' },
  { label: 'Book Appointment', href: '#book' },
  { label: 'Visit Us', href: '#visit' },
]

export const STATS = [
  { id: 'patients', value: 25000, suffix: '+', label: 'Patients cared for' },
  { id: 'doctors', value: 48, suffix: '+', label: 'Specialist doctors' },
  { id: 'years', value: 15, suffix: '', label: 'Years of trust' },
]

export const DEPARTMENTS = [
  {
    id: 'general',
    name: 'General Medicine',
    description: 'Comprehensive primary care for everyday health needs.',
    icon: Stethoscope,
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    description: 'Heart health, diagnostics, and preventive cardiac care.',
    icon: HeartPulse,
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Gentle, expert care for infants, children, and teens.',
    icon: Baby,
  },
  {
    id: 'neurology',
    name: 'Neurology',
    description: 'Care for brain, spine, and nervous system conditions.',
    icon: Brain,
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    description: 'Bone, joint, and mobility care to keep you moving.',
    icon: Bone,
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    description: 'Complete eye exams, vision care, and treatments.',
    icon: Eye,
  },
]

export const DOCTORS = [
  { id: 'd1', departmentId: 'general', name: 'Dr. Sarah Mitchell', specialty: 'General Physician', years: 12, initials: 'SM' },
  { id: 'd2', departmentId: 'general', name: 'Dr. James Carter', specialty: 'Internal Medicine', years: 9, initials: 'JC' },
  { id: 'd3', departmentId: 'cardiology', name: 'Dr. Aisha Patel', specialty: 'Cardiologist', years: 15, initials: 'AP' },
  { id: 'd4', departmentId: 'cardiology', name: 'Dr. Robert Kim', specialty: 'Interventional Cardiologist', years: 11, initials: 'RK' },
  { id: 'd5', departmentId: 'pediatrics', name: 'Dr. Emily Nguyen', specialty: 'Pediatrician', years: 10, initials: 'EN' },
  { id: 'd6', departmentId: 'pediatrics', name: 'Dr. Daniel Brooks', specialty: 'Child Health Specialist', years: 7, initials: 'DB' },
  { id: 'd7', departmentId: 'neurology', name: 'Dr. Laura Chen', specialty: 'Neurologist', years: 14, initials: 'LC' },
  { id: 'd8', departmentId: 'neurology', name: 'Dr. Michael Okafor', specialty: 'Neuro Physician', years: 8, initials: 'MO' },
  { id: 'd9', departmentId: 'orthopedics', name: 'Dr. Priya Sharma', specialty: 'Orthopedic Surgeon', years: 13, initials: 'PS' },
  { id: 'd10', departmentId: 'orthopedics', name: 'Dr. Thomas Reed', specialty: 'Sports Medicine', years: 6, initials: 'TR' },
  { id: 'd11', departmentId: 'ophthalmology', name: 'Dr. Hana Yusuf', specialty: 'Ophthalmologist', years: 11, initials: 'HY' },
  { id: 'd12', departmentId: 'ophthalmology', name: 'Dr. Kevin Park', specialty: 'Eye Surgeon', years: 9, initials: 'KP' },
]

export const BOOKING_STEPS = [
  { id: 1, label: 'Department' },
  { id: 2, label: 'Doctor' },
  { id: 3, label: 'Date & Time' },
  { id: 4, label: 'Your Details' },
]

export const BOOKING_CONFIG = {
  daysToShow: 7,
  excludeWeekday: 0,
  slotStartHour: 9,
  slotEndHour: 16,
  slotEndMinute: 30,
  slotIntervalMinutes: 30,
}

export const INFO_CARDS = [
  {
    id: 'hours',
    title: 'Opening Hours',
    lines: ['Monday – Saturday', '8:00 AM – 8:00 PM', 'Sunday: Emergency only'],
    icon: Clock,
  },
  {
    id: 'location',
    title: 'Find Us',
    lines: ['120 Wellness Avenue', 'Springfield, SP 10200', 'Free parking available'],
    icon: MapPin,
  },
  {
    id: 'bring',
    title: 'What to Bring',
    lines: ['Photo ID & insurance card', 'Previous medical records', 'List of current medications'],
    icon: ClipboardList,
  },
]

export const EMERGENCY_INFO = {
  label: 'Emergency?',
  message: 'Our emergency department is open 24/7. Call us immediately for urgent care.',
  phone: '+1 (555) 911-0000',
}

export const CONFETTI_COLORS = ['#0f766e', '#14b8a6', '#5eead4', '#f59e0b', '#f97316', '#99f6e4']

export function getAvailableDates(config = BOOKING_CONFIG) {
  const dates = []
  const cursor = new Date()
  cursor.setHours(0, 0, 0, 0)
  let guard = 0
  while (dates.length < config.daysToShow && guard < 30) {
    cursor.setDate(cursor.getDate() + 1)
    guard += 1
    if (cursor.getDay() === config.excludeWeekday) continue
    dates.push(new Date(cursor))
  }
  return dates
}

export function formatDateLong(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
}

export function formatDateISO(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getTimeSlots(config = BOOKING_CONFIG) {
  const slots = []
  let hour = config.slotStartHour
  let minute = 0
  while (
    hour < config.slotEndHour ||
    (hour === config.slotEndHour && minute <= config.slotEndMinute)
  ) {
    const label = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
    slots.push(label)
    minute += config.slotIntervalMinutes
    if (minute >= 60) {
      hour += 1
      minute -= 60
    }
  }
  return slots
}

export function isSlotBooked(dateISO, time, doctorId) {
  if (!dateISO || !time || !doctorId) return false
  const seed = `${dateISO}|${time}|${doctorId}`
  let hash = 0
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100
  }
  return hash % 5 === 0
}

export function generateReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = 'CC-'
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return out
}
