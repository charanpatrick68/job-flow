import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import JobCard from '../components/JobCard'
import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import { useFilteredApplications } from '../hooks/useFilteredApplications'
import styles from './Applications.module.css'

const TABS = [
  { key: 'all',          label: 'All',       countKey: 'all' },
  { key: 'Applied',      label: 'Applied',   countKey: 'Applied' },
  { key: 'Interviewing', label: 'Interview', countKey: 'Interviewing' },
  { key: 'Offer',        label: 'Offer',     countKey: 'Offer' },
  { key: 'Rejected',     label: 'Rejected',  countKey: 'Rejected' },
]

export default function Applications() {
  const navigate = useNavigate()
  const {
    filtered, counts,
    searchQuery, setSearchQuery,
    filterStatus, setFilterStatus,
    filterPlatform, setFilterPlatform,
    filterLocation, setFilterLocation,
    sortField, setSortField,
    activeTab, setActiveTab,
    clearFilters,
  } = useFilteredApplications()

  return (
    <div className={styles.page}>
      {/* Topbar */}
      <div className={styles.topbar}>
        <h1 className={styles.heading}>Applications</h1>
        <div className={styles.topActions}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <button className={styles.btnPrimary} onClick={() => navigate('/applications/new')}>
            + Add
          </button>
        </div>
      </div>

      <div className={styles.content}>
        {/* Filters */}
        <Filters
          filterStatus={filterStatus}   setFilterStatus={setFilterStatus}
          filterPlatform={filterPlatform} setFilterPlatform={setFilterPlatform}
          filterLocation={filterLocation} setFilterLocation={setFilterLocation}
          sortField={sortField}         setSortField={setSortField}
          onClear={clearFilters}
        />

        {/* Pipeline Tabs */}
        <div className={styles.tabs}>
          {TABS.map(tab => (
            <button
              key={tab.key}
              className={`${styles.tab} ${activeTab === tab.key ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
              <span className={styles.tabCount}>{counts[tab.countKey]}</span>
            </button>
          ))}
        </div>

        {/* Table */}
        <div className={styles.tableCard}>
          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>📭</span>
              <div className={styles.emptyTitle}>No applications found</div>
              <div className={styles.emptySub}>Adjust your filters or add a new application</div>
              <button className={styles.btnPrimary} onClick={() => navigate('/applications/new')}>
                Add Application
              </button>
            </div>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Applied</th>
                    <th>Salary</th>
                    <th>Platform</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(app => (
                    <JobCard key={app.id} app={app} view="table" />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
