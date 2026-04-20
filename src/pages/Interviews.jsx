import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApplications } from '../context/ApplicationContext'
import { formatDate, STATUS_COLORS } from '../utils/helpers'
import styles from './Interviews.module.css'

function TimelineSection({ title, items, navigate }) {
  if (items.length === 0) return null
  return (
    <div className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.timeline}>
        {items.map(app => {
          const dt = new Date(app.interviewDate + 'T00:00:00')
          const statusStyle = STATUS_COLORS[app.status] || STATUS_COLORS['Applied']
          const isToday = new Date().toDateString() === dt.toDateString()
          return (
            <div
              key={app.id}
              className={`${styles.item} ${isToday ? styles.today : ''}`}
              onClick={() => navigate(`/applications/${app.id}`)}
            >
              <div className={styles.dateBox}>
                <div className={styles.day}>{dt.getDate()}</div>
                <div className={styles.mon}>{dt.toLocaleString('en', { month: 'short' })}</div>
                <div className={styles.year}>{dt.getFullYear()}</div>
              </div>
              <div className={styles.info}>
                <div className={styles.row}>
                  <div>
                    <div className={styles.company}>{app.company}</div>
                    <div className={styles.role}>{app.role}</div>
                    {app.location && (
                      <div className={styles.location}>{app.location} · {app.locationType}</div>
                    )}
                  </div>
                  <div className={styles.right}>
                    <span
                      className={styles.badge}
                      style={{ background: statusStyle.bg, color: statusStyle.color }}
                    >
                      {app.status}
                    </span>
                    {isToday && <span className={styles.todayBadge}>Today</span>}
                  </div>
                </div>
                {app.notes && (
                  <div className={styles.notes}>{app.notes.slice(0, 100)}{app.notes.length > 100 ? '…' : ''}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Interviews() {
  const { applications } = useApplications()
  const navigate = useNavigate()

  const { upcoming, past } = useMemo(() => {
    const now = new Date()
    const withDate = applications
      .filter(a => a.interviewDate)
      .sort((a, b) => new Date(a.interviewDate) - new Date(b.interviewDate))
    return {
      upcoming: withDate.filter(a => new Date(a.interviewDate + 'T23:59:59') >= now),
      past:     withDate.filter(a => new Date(a.interviewDate + 'T23:59:59') < now).reverse(),
    }
  }, [applications])

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div>
          <h1 className={styles.heading}>Interviews</h1>
          <p className={styles.sub}>
            {upcoming.length} upcoming · {past.length} past
          </p>
        </div>
      </div>

      <div className={styles.content}>
        {upcoming.length === 0 && past.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>📅</span>
            <div className={styles.emptyTitle}>No interviews scheduled</div>
            <div className={styles.emptySub}>
              Add interview dates when editing your applications to see them here
            </div>
          </div>
        ) : (
          <>
            <TimelineSection title="Upcoming" items={upcoming} navigate={navigate} />
            <TimelineSection title="Past Interviews" items={past} navigate={navigate} />
          </>
        )}
      </div>
    </div>
  )
}
