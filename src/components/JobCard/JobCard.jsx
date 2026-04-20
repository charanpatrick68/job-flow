import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdEdit, MdDelete, MdBookmark, MdBookmarkBorder } from 'react-icons/md'
import { useApplications } from '../../context/ApplicationContext'
import { formatDate, formatSalary, STATUS_COLORS } from '../../utils/helpers'
import { getLogoUrl } from '../../services/api'
import { toast } from 'react-toastify'
import styles from './JobCard.module.css'

export default function JobCard({ app, view = 'table' }) {
  const { deleteApplication, toggleBookmark } = useApplications()
  const navigate = useNavigate()
  const [imgErr, setImgErr] = useState(false)

  const statusStyle = STATUS_COLORS[app.status] || STATUS_COLORS['Applied']

  function handleDelete(e) {
    e.stopPropagation()
    if (!window.confirm(`Delete application for ${app.company}?`)) return
    deleteApplication(app.id)
    toast.info('Application deleted')
  }

  function handleBookmark(e) {
    e.stopPropagation()
    toggleBookmark(app.id)
    toast.success(app.bookmarked ? 'Bookmark removed' : 'Bookmarked!')
  }

  function handleEdit(e) {
    e.stopPropagation()
    navigate(`/applications/${app.id}`)
  }

  const Logo = () => (
    <div className={styles.logo}>
      {app.domain && !imgErr ? (
        <img
          src={getLogoUrl(app.domain)}
          alt={app.company}
          onError={() => setImgErr(true)}
        />
      ) : (
        <span>{(app.company || '?')[0].toUpperCase()}</span>
      )}
    </div>
  )

  const StatusBadge = () => (
    <span
      className={styles.badge}
      style={{ background: statusStyle.bg, color: statusStyle.color }}
    >
      <span className={styles.dot} style={{ background: statusStyle.dot }} />
      {app.status}
    </span>
  )

  const Actions = ({ stop = true }) => (
    <div className={styles.actions} onClick={stop ? e => e.stopPropagation() : undefined}>
      <button
        className={`${styles.iconBtn} ${app.bookmarked ? styles.bookmarked : ''}`}
        onClick={handleBookmark}
        title="Bookmark"
      >
        {app.bookmarked ? <MdBookmark size={14} /> : <MdBookmarkBorder size={14} />}
      </button>
      <button className={styles.iconBtn} onClick={handleEdit} title="Edit">
        <MdEdit size={14} />
      </button>
      <button className={`${styles.iconBtn} ${styles.danger}`} onClick={handleDelete} title="Delete">
        <MdDelete size={14} />
      </button>
    </div>
  )

  if (view === 'card') {
    return (
      <div className={styles.card} onClick={() => navigate(`/applications/${app.id}`)}>
        <div className={styles.cardHeader}>
          <Logo />
          <div className={styles.cardMeta}>
            <div className={styles.companyName}>{app.company}</div>
            <div className={styles.role}>{app.role}</div>
          </div>
          <StatusBadge />
        </div>
        <div className={styles.cardTags}>
          {app.salary ? <span className={styles.salary}>{formatSalary(app.salary)}/yr</span> : null}
          {app.platform && <span className={styles.tag}>{app.platform}</span>}
          {app.locationType && <span className={styles.tag}>{app.locationType}</span>}
        </div>
        {app.notes && (
          <div className={styles.cardNotes}>
            {app.notes.slice(0, 80)}{app.notes.length > 80 ? '…' : ''}
          </div>
        )}
        <div className={styles.cardFooter}>
          <span className={styles.dateLabel}>Applied {formatDate(app.appliedDate)}</span>
          <Actions />
        </div>
      </div>
    )
  }

  // Table row view
  return (
    <tr className={styles.row} onClick={() => navigate(`/applications/${app.id}`)}>
      <td>
        <div className={styles.companyCell}>
          <Logo />
          <div>
            <div className={styles.companyName}>{app.company}</div>
            <div className={styles.location}>
              {app.location || ''}
              {app.locationType ? ` · ${app.locationType}` : ''}
            </div>
          </div>
        </div>
      </td>
      <td className={styles.roleCell}>{app.role}</td>
      <td><StatusBadge /></td>
      <td className={styles.dateCell}>{formatDate(app.appliedDate)}</td>
      <td className={styles.salary}>{formatSalary(app.salary)}</td>
      <td><span className={styles.tag}>{app.platform || '—'}</span></td>
      <td onClick={e => e.stopPropagation()}><Actions stop={false} /></td>
    </tr>
  )
}
