import { MdSearch, MdClose } from 'react-icons/md'
import styles from './SearchBar.module.css'

export default function SearchBar({ value, onChange, placeholder = 'Search company or role…' }) {
  return (
    <div className={styles.wrap}>
      <MdSearch size={16} className={styles.icon} />
      <input
        type="text"
        className={styles.input}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange('')}>
          <MdClose size={14} />
        </button>
      )}
    </div>
  )
}
