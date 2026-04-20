import { createContext, useContext, useState, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ApplicationContext = createContext(null)

const SEED_DATA = [
  { id: 'seed1', company: 'Google', role: 'Frontend Engineer', location: 'Bangalore', locationType: 'Hybrid', salary: 45, platform: 'LinkedIn', status: 'Interviewing', appliedDate: daysAgo(14), interviewDate: daysFromNow(3), notes: 'Team interview with 4 rounds', bookmarked: true, domain: 'google.com' },
  { id: 'seed2', company: 'Microsoft', role: 'Software Engineer II', location: 'Hyderabad', locationType: 'On-site', salary: 38, platform: 'Company Website', status: 'Applied', appliedDate: daysAgo(10), interviewDate: '', notes: 'Referred by friend', bookmarked: true, domain: 'microsoft.com' },
  { id: 'seed3', company: 'Flipkart', role: 'React Developer', location: 'Bangalore', locationType: 'Hybrid', salary: 22, platform: 'Naukri', status: 'Applied', appliedDate: daysAgo(8), interviewDate: '', notes: '', bookmarked: false, domain: 'flipkart.com' },
  { id: 'seed4', company: 'Swiggy', role: 'Senior Frontend', location: 'Bangalore', locationType: 'Remote', salary: 28, platform: 'Referral', status: 'Offer', appliedDate: daysAgo(30), interviewDate: daysAgo(12), notes: 'Offer received! ₹28L + ESOPs', bookmarked: true, domain: 'swiggy.com' },
  { id: 'seed5', company: 'Zomato', role: 'UI Engineer', location: 'Gurugram', locationType: 'Hybrid', salary: 20, platform: 'LinkedIn', status: 'Rejected', appliedDate: daysAgo(25), interviewDate: daysAgo(15), notes: 'Good experience, feedback pending', bookmarked: false, domain: 'zomato.com' },
  { id: 'seed6', company: 'Razorpay', role: 'Product Engineer', location: 'Bangalore', locationType: 'On-site', salary: 30, platform: 'AngelList', status: 'Interviewing', appliedDate: daysAgo(18), interviewDate: daysFromNow(7), notes: '2nd round scheduled', bookmarked: false, domain: 'razorpay.com' },
  { id: 'seed7', company: 'Atlassian', role: 'Frontend Developer', location: 'Remote', locationType: 'Remote', salary: 52, platform: 'LinkedIn', status: 'Applied', appliedDate: daysAgo(5), interviewDate: '', notes: '', bookmarked: true, domain: 'atlassian.com' },
  { id: 'seed8', company: 'Notion', role: 'Software Engineer', location: 'Remote', locationType: 'Remote', salary: 60, platform: 'Company Website', status: 'Applied', appliedDate: daysAgo(3), interviewDate: '', notes: 'Dream job!', bookmarked: true, domain: 'notion.so' },
  { id: 'seed9', company: 'Meesho', role: 'React Native Dev', location: 'Bangalore', locationType: 'Hybrid', salary: 18, platform: 'Glassdoor', status: 'Rejected', appliedDate: daysAgo(40), interviewDate: daysAgo(30), notes: '', bookmarked: false, domain: 'meesho.com' },
  { id: 'seed10', company: 'CRED', role: 'Frontend Engineer', location: 'Bangalore', locationType: 'On-site', salary: 24, platform: 'Referral', status: 'Interviewing', appliedDate: daysAgo(12), interviewDate: daysFromNow(1), notes: 'Final round tomorrow!', bookmarked: false, domain: 'cred.club' },
]

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}
function daysFromNow(n) {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function ApplicationProvider({ children }) {
  const [applications, setApplications] = useLocalStorage('jobflow_apps', SEED_DATA)

  function addApplication(data) {
    const newApp = { ...data, id: uid(), bookmarked: false }
    setApplications(prev => [newApp, ...prev])
    return newApp
  }

  function updateApplication(id, data) {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, ...data } : a))
  }

  function deleteApplication(id) {
    setApplications(prev => prev.filter(a => a.id !== id))
  }

  function toggleBookmark(id) {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, bookmarked: !a.bookmarked } : a))
  }

  function getById(id) {
    return applications.find(a => a.id === id)
  }

  return (
    <ApplicationContext.Provider value={{
      applications,
      addApplication,
      updateApplication,
      deleteApplication,
      toggleBookmark,
      getById,
    }}>
      {children}
    </ApplicationContext.Provider>
  )
}

export function useApplications() {
  const ctx = useContext(ApplicationContext)
  if (!ctx) throw new Error('useApplications must be used within ApplicationProvider')
  return ctx
}
