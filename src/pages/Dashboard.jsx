import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApplications } from '../context/ApplicationContext'
import { PipelineChart, MonthlyChart, SalaryChart } from '../components/Charts'
import { formatDate, STATUS_COLORS } from '../utils/helpers'
import styles from './Dashboard.module.css'

const fadeUp = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }

function StatCard({ label, value, color, sub }) {
  return (
    <motion.div variants={fadeUp} className={`${styles.statCard} ${styles[color]}`}>
      <div className={styles.statLabel}>{label}</div>
      <div className={`${styles.statValue} ${styles[color + 'Text']}`}>{value}</div>
      {sub && <div className={styles.statSub}>{sub}</div>}
    </motion.div>
  )
}

export default function Dashboard() {
  const { applications } = useApplications()
  const navigate = useNavigate()

  const stats = useMemo(() => {
    const total       = applications.length
    const applied     = applications.filter(a => a.status === 'Applied').length
    const interviewing = applications.filter(a => a.status === 'Interviewing').length
    const offers      = applications.filter(a => a.status === 'Offer').length
    const rejected    = applications.filter(a => a.status === 'Rejected').length
    const responseRate = total ? Math.round(((interviewing + offers) / total) * 100) : 0
    return { total, applied, interviewing, offers, rejected, responseRate }
  }, [applications])

  const upcoming = useMemo(() => {
    const now = new Date()
    return applications
      .filter(a => a.interviewDate && new Date(a.interviewDate) >= now)
      .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
      .slice(0, 4)
  }, [applications])

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div>
          <h1 className={styles.heading}>Dashboard</h1>
          <p className={styles.sub}>Your job search at a glance</p>
        </div>
        <button className={styles.btnPrimary} onClick={() => navigate('/applications/new')}>
          + Add Application
        </button>
      </div>

      <motion.div className={styles.statsGrid} variants={container} initial="hidden" animate="show">
        <StatCard label="Total Applications" value={stats.total}       color="purple" sub="Across all platforms" />
        <StatCard label="Interviewing"        value={stats.interviewing} color="amber"  sub="Active pipeline" />
        <StatCard label="Offers Received"     value={stats.offers}      color="green"  sub={`${stats.total ? Math.round((stats.offers/stats.total)*100) : 0}% offer rate`} />
        <StatCard label="Rejections"          value={stats.rejected}    color="red"    sub={`${stats.total ? Math.round((stats.rejected/stats.total)*100) : 0}% rejection rate`} />
        <StatCard label="Response Rate"       value={`${stats.responseRate}%`} color="blue" sub="Interviews + offers" />
      </motion.div>

      <div className={styles.chartsGrid}>
        <PipelineChart />
        <MonthlyChart />
      </div>

      <div className={styles.bottom}>
        <SalaryChart />

        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Upcoming Interviews</h3>
            <button className={styles.btnGhost} onClick={() => navigate('/interviews')}>View All</button>
          </div>
          {upcoming.length === 0 ? (
            <p className={styles.empty}>No upcoming interviews scheduled.</p>
          ) : (
            <div className={styles.timeline}>
              {upcoming.map(a => {
                const dt = new Date(a.interviewDate + 'T00:00:00')
                const statusStyle = STATUS_COLORS[a.status] || STATUS_COLORS['Applied']
                return (
                  <div
                    key={a.id}
                    className={styles.timelineItem}
                    onClick={() => navigate(`/applications/${a.id}`)}
                  >
                    <div className={styles.dateBox}>
                      <div className={styles.dateDay}>{dt.getDate()}</div>
                      <div className={styles.dateMon}>{dt.toLocaleString('en', { month: 'short' })}</div>
                    </div>
                    <div className={styles.timelineInfo}>
                      <div className={styles.timelineCo}>{a.company}</div>
                      <div className={styles.timelineRole}>{a.role}</div>
                    </div>
                    <span className={styles.badge} style={{ background: statusStyle.bg, color: statusStyle.color }}>
                      {a.status}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
