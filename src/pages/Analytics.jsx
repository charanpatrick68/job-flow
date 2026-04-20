import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useApplications } from '../context/ApplicationContext'
import { PlatformChart, FunnelChart, WeeklyChart, MonthlyChart } from '../components/Charts'
import styles from './Analytics.module.css'

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

function StatCard({ label, value, color }) {
  return (
    <motion.div variants={fadeUp} className={styles.statCard}>
      <div className={styles.statLabel}>{label}</div>
      <div className={styles.statValue} style={{ color }}>{value}</div>
    </motion.div>
  )
}

export default function Analytics() {
  const { applications } = useApplications()

  const stats = useMemo(() => {
    const total         = applications.length
    const interviewing  = applications.filter(a => a.status === 'Interviewing').length
    const offers        = applications.filter(a => a.status === 'Offer').length
    const withSalary    = applications.filter(a => a.salary > 0)
    const avgSalary     = withSalary.length
      ? (withSalary.reduce((s, a) => s + a.salary, 0) / withSalary.length).toFixed(1)
      : 0
    const maxSalary     = withSalary.length ? Math.max(...withSalary.map(a => a.salary)) : 0
    const interviewRate = total ? Math.round(((interviewing + offers) / total) * 100) : 0
    const offerRate     = total ? Math.round((offers / total) * 100) : 0

    const platformCounts = {}
    applications.forEach(a => { platformCounts[a.platform] = (platformCounts[a.platform] || 0) + 1 })
    const topPlatform = Object.entries(platformCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'

    const bookmarked    = applications.filter(a => a.bookmarked).length

    return { total, avgSalary, maxSalary, interviewRate, offerRate, topPlatform, bookmarked }
  }, [applications])

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div>
          <h1 className={styles.heading}>Analytics</h1>
          <p className={styles.sub}>Insights from your job search</p>
        </div>
      </div>

      <div className={styles.content}>
        <motion.div className={styles.statsGrid} variants={container} initial="hidden" animate="show">
          <StatCard label="Total Applications"  value={stats.total}            color="var(--accent2)" />
          <StatCard label="Avg Salary (₹ LPA)"  value={`₹${stats.avgSalary}L`} color="var(--cyan)"    />
          <StatCard label="Highest Offer"        value={`₹${stats.maxSalary}L`} color="var(--green)"   />
          <StatCard label="Interview Rate"       value={`${stats.interviewRate}%`} color="var(--amber)" />
          <StatCard label="Offer Rate"           value={`${stats.offerRate}%`}  color="var(--green)"   />
          <StatCard label="Top Platform"         value={stats.topPlatform}      color="var(--blue)"    />
        </motion.div>

        <div className={styles.chartsGrid}>
          <PlatformChart />
          <FunnelChart />
        </div>

        <div className={styles.chartsGrid}>
          <MonthlyChart />
          <WeeklyChart />
        </div>
      </div>
    </div>
  )
}
