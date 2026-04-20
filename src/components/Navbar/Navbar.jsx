import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApplications } from '../../context/ApplicationContext'
import {
  MdDashboard, MdBarChart, MdWork, MdBookmark,
  MdCalendarToday, MdSearch, MdMenu, MdClose, MdAdd,
} from 'react-icons/md'
import styles from './Navbar.module.css'

const navItems = [
  { group: 'Overview', items: [
    { to: '/dashboard',   icon: MdDashboard, label: 'Dashboard' },
    { to: '/analytics',   icon: MdBarChart,  label: 'Analytics' },
  ]},
  { group: 'Applications', items: [
    { to: '/applications', icon: MdWork,         label: 'All Applications', badge: 'total' },
    { to: '/bookmarks',    icon: MdBookmark,      label: 'Bookmarks',       badge: 'bookmarked' },
    { to: '/interviews',   icon: MdCalendarToday, label: 'Interviews' },
  ]},
  { group: 'Discover', items: [
    { to: '/suggestions', icon: MdSearch, label: 'Job Suggestions' },
  ]},
]

export default function Navbar() {
  const { applications } = useApplications()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const total      = applications.length
  const bookmarked = applications.filter(a => a.bookmarked).length

  const getBadge = (key) => {
    if (key === 'total')      return total
    if (key === 'bookmarked') return bookmarked
    return null
  }

  return (
    <>
      {/* Mobile top bar */}
      <div className={styles.mobileBar}>
        <button className={styles.hamburger} onClick={() => setOpen(o => !o)}>
          {open ? <MdClose size={20}/> : <MdMenu size={20}/>}
        </button>
        <span className={styles.mobileLogo}>Job<span>Flow</span></span>
        <button className={styles.mobileAdd} onClick={() => { navigate('/applications/new'); setOpen(false) }}>
          <MdAdd size={18}/>
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>J</div>
          <span className={styles.logoText}>Job<span>Flow</span></span>
        </div>

        <nav className={styles.nav}>
          {navItems.map(group => (
            <div key={group.group}>
              <div className={styles.groupLabel}>{group.group}</div>
              {group.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `${styles.navItem} ${isActive ? styles.active : ''}`
                  }
                  onClick={() => setOpen(false)}
                >
                  <item.icon size={16} className={styles.navIcon} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={styles.badge}>{getBadge(item.badge)}</span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className={styles.bottom}>
          <div className={styles.userCard}>
            <div className={styles.avatar}>JS</div>
            <div>
              <div className={styles.userName}>Job Seeker</div>
              <div className={styles.userRole}>Active Search</div>
            </div>
          </div>
        </div>
      </aside>

      {open && <div className={styles.overlay} onClick={() => setOpen(false)} />}
    </>
  )
}
