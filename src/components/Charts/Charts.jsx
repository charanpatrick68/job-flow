import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  BarChart, Bar,
} from 'recharts'
import { useMemo } from 'react'
import { useApplications } from '../../context/ApplicationContext'
import styles from './Charts.module.css'

const COLORS = {
  Applied:      '#3b82f6',
  Interviewing: '#f59e0b',
  Offer:        '#22c55e',
  Rejected:     '#ef4444',
}

const TOOLTIP_STYLE = {
  backgroundColor: '#1c1e22',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px',
  color: '#f0f0f2',
  fontSize: '12px',
}

function ChartCard({ title, sub, children, height = 240 }) {
  return (
    <div className={styles.card}>
      <div className={styles.title}>{title}</div>
      <div className={styles.sub}>{sub}</div>
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function PipelineChart() {
  const { applications } = useApplications()
  const data = useMemo(() => [
    { name: 'Applied',      value: applications.filter(a => a.status === 'Applied').length },
    { name: 'Interviewing', value: applications.filter(a => a.status === 'Interviewing').length },
    { name: 'Offer',        value: applications.filter(a => a.status === 'Offer').length },
    { name: 'Rejected',     value: applications.filter(a => a.status === 'Rejected').length },
  ], [applications])

  return (
    <ChartCard title="Application Pipeline" sub="Distribution by status">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
          {data.map(entry => <Cell key={entry.name} fill={COLORS[entry.name]} />)}
        </Pie>
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: '#9a9ba3' }} />
      </PieChart>
    </ChartCard>
  )
}

export function MonthlyChart() {
  const { applications } = useApplications()
  const data = useMemo(() => {
    const now = new Date()
    const months = {}
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      const label = d.toLocaleString('en', { month: 'short' })
      months[key] = { month: label, count: 0 }
    }
    applications.forEach(a => {
      const key = a.appliedDate?.slice(0, 7)
      if (key && months[key]) months[key].count++
    })
    return Object.values(months)
  }, [applications])

  return (
    <ChartCard title="Applications Over Time" sub="Monthly application volume">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="month" tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Line type="monotone" dataKey="count" name="Applications" stroke="#7c6af7" strokeWidth={2} dot={{ fill: '#7c6af7', r: 4 }} activeDot={{ r: 6 }} />
      </LineChart>
    </ChartCard>
  )
}

export function SalaryChart() {
  const { applications } = useApplications()
  const data = useMemo(() => {
    const buckets = { '<10L': 0, '10–20L': 0, '20–30L': 0, '30–40L': 0, '40L+': 0 }
    applications.forEach(a => {
      if (!a.salary) return
      if (a.salary < 10)       buckets['<10L']++
      else if (a.salary < 20)  buckets['10–20L']++
      else if (a.salary < 30)  buckets['20–30L']++
      else if (a.salary < 40)  buckets['30–40L']++
      else                     buckets['40L+']++
    })
    return Object.entries(buckets).map(([range, count]) => ({ range, count }))
  }, [applications])

  return (
    <ChartCard title="Salary Distribution" sub="Applications by salary range (₹ LPA)" height={180}>
      <BarChart data={data} barSize={28}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="range" tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Bar dataKey="count" name="Applications" fill="#06b6d4" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ChartCard>
  )
}

export function PlatformChart() {
  const { applications } = useApplications()
  const data = useMemo(() => {
    const counts = {}
    applications.forEach(a => { counts[a.platform] = (counts[a.platform] || 0) + 1 })
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([platform, count]) => ({ platform, count }))
  }, [applications])

  return (
    <ChartCard title="Applications by Platform" sub="Which source drives most applications">
      <BarChart data={data} layout="vertical" barSize={20}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
        <XAxis type="number" tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <YAxis dataKey="platform" type="category" tick={{ fill: '#9a9ba3', fontSize: 11 }} axisLine={false} tickLine={false} width={100} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Bar dataKey="count" name="Applications" fill="#7c6af7" radius={[0, 6, 6, 0]} />
      </BarChart>
    </ChartCard>
  )
}

export function FunnelChart() {
  const { applications } = useApplications()
  const data = useMemo(() => {
    const total      = applications.length
    const interview  = applications.filter(a => a.status === 'Interviewing' || a.status === 'Offer').length
    const offer      = applications.filter(a => a.status === 'Offer').length
    const rejected   = applications.filter(a => a.status === 'Rejected').length
    return [
      { stage: 'Applied',    count: total },
      { stage: 'Interview',  count: interview },
      { stage: 'Offer',      count: offer },
      { stage: 'Rejected',   count: rejected },
    ]
  }, [applications])

  const funnelColors = ['#3b82f6', '#f59e0b', '#22c55e', '#ef4444']

  return (
    <ChartCard title="Application Funnel" sub="Pipeline conversion breakdown">
      <BarChart data={data} barSize={36}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="stage" tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Bar dataKey="count" name="Count" radius={[6, 6, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={entry.stage} fill={funnelColors[index]} />
          ))}
        </Bar>
      </BarChart>
    </ChartCard>
  )
}

export function WeeklyChart() {
  const { applications } = useApplications()
  const data = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const counts = [0, 0, 0, 0, 0, 0, 0]
    applications.forEach(a => {
      if (a.appliedDate) counts[new Date(a.appliedDate + 'T00:00:00').getDay()]++
    })
    return days.map((day, i) => ({ day, count: counts[i], isWeekend: i === 0 || i === 6 }))
  }, [applications])

  return (
    <ChartCard title="Weekly Activity" sub="Applications by day of week" height={180}>
      <BarChart data={data} barSize={28}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="day" tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#5e6070', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip contentStyle={TOOLTIP_STYLE} />
        <Bar dataKey="count" name="Applications" radius={[6, 6, 0, 0]}>
          {data.map(entry => (
            <Cell key={entry.day} fill={entry.isWeekend ? 'rgba(94,96,112,0.5)' : '#06b6d4'} />
          ))}
        </Bar>
      </BarChart>
    </ChartCard>
  )
}
