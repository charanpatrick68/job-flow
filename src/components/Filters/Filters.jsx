import { PLATFORMS, LOCATION_TYPES, STATUSES } from '../../utils/helpers'
import styles from './Filters.module.css'

export default function Filters({
  filterStatus, setFilterStatus,
  filterPlatform, setFilterPlatform,
  filterLocation, setFilterLocation,
  sortField, setSortField,
  onClear,
}) {
  const hasFilters = filterStatus || filterPlatform || filterLocation || (sortField && sortField !== 'date-desc')

  return (
    <div className={styles.bar}>
      <select
        className={styles.select}
        value={filterStatus}
        onChange={e => setFilterStatus(e.target.value)}
      >
        <option value="">All Status</option>
        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
      </select>

      <select
        className={styles.select}
        value={filterPlatform}
        onChange={e => setFilterPlatform(e.target.value)}
      >
        <option value="">All Platforms</option>
        {PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
      </select>

      <select
        className={styles.select}
        value={filterLocation}
        onChange={e => setFilterLocation(e.target.value)}
      >
        <option value="">All Locations</option>
        {LOCATION_TYPES.map(l => <option key={l} value={l}>{l}</option>)}
      </select>

      <select
        className={styles.select}
        value={sortField}
        onChange={e => setSortField(e.target.value)}
      >
        <option value="date-desc">Newest First</option>
        <option value="date-asc">Oldest First</option>
        <option value="salary-desc">Salary (High)</option>
        <option value="salary-asc">Salary (Low)</option>
        <option value="company">Company A–Z</option>
      </select>

      {hasFilters && (
        <button className={styles.clearBtn} onClick={onClear}>
          Clear Filters
        </button>
      )}
    </div>
  )
}
