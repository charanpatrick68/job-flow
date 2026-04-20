import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { fetchJobSuggestions } from '../services/api'
import { useApplications } from '../context/ApplicationContext'
import styles from './Suggestions.module.css'

const ROLES = [
  'Frontend Engineer', 'Backend Developer', 'Full Stack Developer',
  'React Developer', 'Node.js Engineer', 'DevOps Engineer',
  'Data Scientist', 'ML Engineer', 'Product Manager',
  'UI/UX Designer', 'QA Engineer', 'Cloud Architect',
  'Mobile Developer', 'Android Engineer', 'iOS Developer',
  'Software Engineer', 'Systems Engineer', 'Data Analyst',
  'Blockchain Developer', 'Security Engineer',
]
const COMPANIES_FALLBACK = [
  'TechCorp', 'InnovateLab', 'CodeWorks', 'DevHub',
  'CloudSoft', 'DataFlow', 'BuildTech', 'NexGen',
  'StartupXYZ', 'FintechCo',
]
const PLATFORMS = ['LinkedIn', 'Indeed', 'AngelList', 'Company Website', 'Naukri', 'Glassdoor']
const LOC_TYPES = ['Remote', 'Hybrid', 'On-site']
const STATUS_COLORS_MAP = {
  Remote:   { bg: 'rgba(34,197,94,0.12)',  color: '#4ade80' },
  Hybrid:   { bg: 'rgba(245,158,11,0.12)', color: '#fbbf24' },
  'On-site':{ bg: 'rgba(59,130,246,0.12)', color: '#60a5fa' },
}

function mapToJob(product, index) {
  return {
    _id:      product.id,
    role:     ROLES[index % ROLES.length],
    company:  product.brand || COMPANIES_FALLBACK[index % COMPANIES_FALLBACK.length],
    salary:   Math.round(8 + (product.price % 55)),
    platform: PLATFORMS[index % PLATFORMS.length],
    locType:  LOC_TYPES[index % LOC_TYPES.length],
    desc:     product.description,
    rating:   product.rating,
    domain:   null,
  }
}

export default function Suggestions() {
  const [jobs, setJobs]       = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const { addApplication }    = useApplications()
  const navigate              = useNavigate()

  useEffect(() => {
    setLoading(true)
    fetchJobSuggestions(20)
      .then(products => {
        setJobs(products.map(mapToJob))
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load suggestions. Check your internet connection.')
        setLoading(false)
      })
  }, [])

  function handleQuickApply(job) {
    const today = new Date().toISOString().split('T')[0]
    addApplication({
      company:      job.company,
      role:         job.role,
      location:     '',
      locationType: job.locType,
      salary:       job.salary,
      platform:     job.platform,
      status:       'Applied',
      appliedDate:  today,
      interviewDate:'',
      domain:       job.domain || '',
      notes:        `Applied via Job Suggestions. Original rating: ${job.rating}`,
    })
    toast.success(`Applied to ${job.role} at ${job.company}!`)
  }

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <div>
          <h1 className={styles.heading}>Job Suggestions</h1>
          <p className={styles.sub}>Fetched live from DummyJSON API · Click Quick Apply to track instantly</p>
        </div>
        {!loading && !error && (
          <div className={styles.apiNote}>
            <span className={styles.apiDot} />
            {jobs.length} listings loaded
          </div>
        )}
      </div>

      <div className={styles.content}>
        {loading && (
          <div className={styles.loadingWrap}>
            <div className={styles.spinner} />
            <p className={styles.loadingText}>Fetching job listings…</p>
          </div>
        )}

        {error && (
          <div className={styles.errorWrap}>
            <span className={styles.errorIcon}>🌐</span>
            <div className={styles.errorTitle}>Failed to load</div>
            <div className={styles.errorSub}>{error}</div>
            <button
              className={styles.btnPrimary}
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className={styles.grid}>
            {jobs.map(job => {
              const locStyle = STATUS_COLORS_MAP[job.locType] || STATUS_COLORS_MAP['Remote']
              return (
                <div key={job._id} className={styles.card}>
                  <div className={styles.cardTop}>
                    <div className={styles.platformRow}>
                      <span className={styles.platform}>{job.platform}</span>
                      <span
                        className={styles.locBadge}
                        style={{ background: locStyle.bg, color: locStyle.color }}
                      >
                        {job.locType}
                      </span>
                    </div>
                    <h3 className={styles.role}>{job.role}</h3>
                    <div className={styles.company}>{job.company}</div>
                  </div>

                  <p className={styles.desc}>
                    {job.desc.length > 90 ? job.desc.slice(0, 90) + '…' : job.desc}
                  </p>

                  <div className={styles.metaRow}>
                    <span className={styles.salary}>₹{job.salary}L / yr</span>
                    <span className={styles.rating}>
                      ★ {job.rating.toFixed(1)}
                    </span>
                  </div>

                  <div className={styles.actions}>
                    <button
                      className={styles.btnPrimary}
                      onClick={() => handleQuickApply(job)}
                    >
                      Quick Apply
                    </button>
                    <button
                      className={styles.btnGhost}
                      onClick={() => {
                        handleQuickApply(job)
                        navigate('/applications')
                      }}
                    >
                      Apply & View
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
