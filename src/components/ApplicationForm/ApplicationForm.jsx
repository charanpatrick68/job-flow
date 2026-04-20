import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { PLATFORMS, LOCATION_TYPES, STATUSES } from '../../utils/helpers'
import styles from './ApplicationForm.module.css'

const schema = yup.object({
  company:       yup.string().required('Company name is required'),
  role:          yup.string().required('Job role is required'),
  appliedDate:   yup.string().required('Applied date is required'),
  location:      yup.string(),
  locationType:  yup.string().oneOf(LOCATION_TYPES),
  salary:        yup.number().transform(v => (isNaN(v) ? undefined : v)).nullable(),
  platform:      yup.string().oneOf(PLATFORMS),
  status:        yup.string().oneOf(STATUSES),
  interviewDate: yup.string(),
  domain:        yup.string(),
  notes:         yup.string(),
})

export default function ApplicationForm({ defaultValues, onSubmit, onCancel, loading }) {
  const today = new Date().toISOString().split('T')[0]

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: defaultValues || {
      company: '', role: '', location: '', locationType: 'On-site',
      salary: '', platform: 'LinkedIn', status: 'Applied',
      appliedDate: today, interviewDate: '', domain: '', notes: '',
    },
  })

  useEffect(() => {
    if (defaultValues) reset(defaultValues)
  }, [defaultValues, reset])

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className={styles.grid}>

        <div className={styles.group}>
          <label className={styles.label}>Company Name *</label>
          <input className={`${styles.input} ${errors.company ? styles.error : ''}`}
            placeholder="e.g. Google" {...register('company')} />
          {errors.company && <span className={styles.errMsg}>{errors.company.message}</span>}
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Job Role *</label>
          <input className={`${styles.input} ${errors.role ? styles.error : ''}`}
            placeholder="e.g. Frontend Engineer" {...register('role')} />
          {errors.role && <span className={styles.errMsg}>{errors.role.message}</span>}
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Location</label>
          <input className={styles.input} placeholder="e.g. Bangalore, India" {...register('location')} />
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Location Type</label>
          <select className={styles.input} {...register('locationType')}>
            {LOCATION_TYPES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Salary (₹ LPA)</label>
          <input type="number" className={styles.input} placeholder="e.g. 12" {...register('salary')} />
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Platform</label>
          <select className={styles.input} {...register('platform')}>
            {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Status</label>
          <select className={styles.input} {...register('status')}>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Applied Date *</label>
          <input type="date" className={`${styles.input} ${errors.appliedDate ? styles.error : ''}`}
            {...register('appliedDate')} />
          {errors.appliedDate && <span className={styles.errMsg}>{errors.appliedDate.message}</span>}
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Interview Date</label>
          <input type="date" className={styles.input} {...register('interviewDate')} />
        </div>

        <div className={styles.group}>
          <label className={styles.label}>Company Domain (for logo)</label>
          <input className={styles.input} placeholder="e.g. google.com" {...register('domain')} />
        </div>

        <div className={`${styles.group} ${styles.full}`}>
          <label className={styles.label}>Notes</label>
          <textarea className={styles.input} rows={3}
            placeholder="Contacts, links, round details…" {...register('notes')} />
        </div>
      </div>

      <div className={styles.footer}>
        {onCancel && (
          <button type="button" className={styles.btnGhost} onClick={onCancel} disabled={loading}>
            Cancel
          </button>
        )}
        <button type="submit" className={styles.btnPrimary} disabled={loading}>
          {loading ? 'Saving…' : 'Save Application'}
        </button>
      </div>
    </form>
  )
}
