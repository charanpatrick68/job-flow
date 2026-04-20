import { useParams, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useApplications } from '../context/ApplicationContext'
import ApplicationForm from '../components/ApplicationForm'
import styles from './AddApplication.module.css'

export default function AddApplication() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addApplication, updateApplication, getById } = useApplications()

  const isEdit = Boolean(id)
  const existing = isEdit ? getById(id) : null

  function handleSubmit(data) {
    if (isEdit) {
      updateApplication(id, data)
      toast.success('Application updated!')
    } else {
      addApplication(data)
      toast.success('Application added!')
    }
    navigate('/applications')
  }

  if (isEdit && !existing) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <span className={styles.notFoundIcon}>🔍</span>
          <h2>Application not found</h2>
          <button className={styles.btnGhost} onClick={() => navigate('/applications')}>
            ← Back to Applications
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <button className={styles.backBtn} onClick={() => navigate('/applications')}>
          ← Back
        </button>
        <div>
          <h1 className={styles.heading}>{isEdit ? 'Edit Application' : 'Add New Application'}</h1>
          <p className={styles.sub}>
            {isEdit
              ? `Editing ${existing?.company} — ${existing?.role}`
              : 'Track a new job application'}
          </p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.formCard}>
          <ApplicationForm
            defaultValues={existing || undefined}
            onSubmit={handleSubmit}
            onCancel={() => navigate('/applications')}
          />
        </div>

        {!isEdit && (
          <div className={styles.tips}>
            <h3 className={styles.tipsTitle}>💡 Tips</h3>
            <ul className={styles.tipsList}>
              <li>Add the company domain (e.g. <code>google.com</code>) for automatic logo fetching.</li>
              <li>Set an interview date so it shows up in your Interviews calendar.</li>
              <li>Use Notes to save recruiter contacts, job links, or round details.</li>
              <li>Keep Status updated as you progress through the pipeline.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
