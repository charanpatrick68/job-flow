import { Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'
import AddApplication from './pages/AddApplication'
import Analytics from './pages/Analytics'
import Bookmarks from './pages/Bookmarks'
import Interviews from './pages/Interviews'
import Suggestions from './pages/Suggestions'
import styles from './App.module.css'

export default function App() {
  return (
    <div className={styles.app}>
      <Navbar />
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/new" element={<AddApplication />} />
          <Route path="/applications/:id" element={<AddApplication />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/interviews" element={<Interviews />} />
          <Route path="/suggestions" element={<Suggestions />} />
        </Routes>
      </main>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  )
}
