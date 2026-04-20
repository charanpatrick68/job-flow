export function formatDate(d) {
  if (!d) return '—'
  const dt = new Date(d + 'T00:00:00')
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function formatSalary(s) {
  if (!s) return '—'
  return `₹${s}L`
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export const STATUS_COLORS = {
  Applied:      { bg: 'rgba(59,130,246,0.12)',   color: '#60a5fa', dot: '#60a5fa' },
  Interviewing: { bg: 'rgba(245,158,11,0.12)',   color: '#fbbf24', dot: '#fbbf24' },
  Offer:        { bg: 'rgba(34,197,94,0.12)',    color: '#4ade80', dot: '#4ade80' },
  Rejected:     { bg: 'rgba(239,68,68,0.12)',    color: '#f87171', dot: '#f87171' },
}

export const PLATFORMS = [
  'LinkedIn', 'Indeed', 'Company Website', 'Referral',
  'Naukri', 'Glassdoor', 'AngelList', 'Other',
]

export const LOCATION_TYPES = ['On-site', 'Remote', 'Hybrid']

export const STATUSES = ['Applied', 'Interviewing', 'Offer', 'Rejected']
