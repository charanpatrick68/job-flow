import { useApplications } from '../context/ApplicationContext'
import JobCard from '../components/JobCard'
import styles from './Bookmarks.module.css'

export default function Bookmarks() {
  const { applications } = useApplications()
  const bookmarked = applications.filter(a => a.bookmarked)

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div>
          <h1 className={styles.heading}>Bookmarks</h1>
          <p className={styles.sub}>{bookmarked.length} saved application{bookmarked.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className={styles.content}>
        {bookmarked.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🔖</span>
            <div className={styles.emptyTitle}>No bookmarks yet</div>
            <div className={styles.emptySub}>
              Click the bookmark icon on any application to save it here
            </div>
          </div>
        ) : (
          <div className={styles.grid}>
            {bookmarked.map(app => (
              <JobCard key={app.id} app={app} view="card" />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
