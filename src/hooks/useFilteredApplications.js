import { useState, useMemo } from 'react'
import { useApplications as useCtx } from '../context/ApplicationContext'
import { useDebounce } from './useDebounce'

export function useFilteredApplications() {
  const { applications } = useCtx()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterPlatform, setFilterPlatform] = useState('')
  const [filterLocation, setFilterLocation] = useState('')
  const [sortField, setSortField] = useState('date-desc')
  const [activeTab, setActiveTab] = useState('all')

  const debouncedSearch = useDebounce(searchQuery, 400)

  const filtered = useMemo(() => {
    let list = [...applications]

    if (activeTab !== 'all') list = list.filter(a => a.status === activeTab)
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      list = list.filter(a =>
        a.company.toLowerCase().includes(q) || a.role.toLowerCase().includes(q)
      )
    }
    if (filterStatus)   list = list.filter(a => a.status === filterStatus)
    if (filterPlatform) list = list.filter(a => a.platform === filterPlatform)
    if (filterLocation) list = list.filter(a => a.locationType === filterLocation)

    switch (sortField) {
      case 'date-asc':    list.sort((a,b) => new Date(a.appliedDate) - new Date(b.appliedDate)); break
      case 'salary-desc': list.sort((a,b) => (b.salary||0) - (a.salary||0)); break
      case 'salary-asc':  list.sort((a,b) => (a.salary||0) - (b.salary||0)); break
      case 'company':     list.sort((a,b) => a.company.localeCompare(b.company)); break
      default:            list.sort((a,b) => new Date(b.appliedDate) - new Date(a.appliedDate))
    }
    return list
  }, [applications, activeTab, debouncedSearch, filterStatus, filterPlatform, filterLocation, sortField])

  const counts = useMemo(() => ({
    all: applications.length,
    Applied: applications.filter(a => a.status === 'Applied').length,
    Interviewing: applications.filter(a => a.status === 'Interviewing').length,
    Offer: applications.filter(a => a.status === 'Offer').length,
    Rejected: applications.filter(a => a.status === 'Rejected').length,
  }), [applications])

  function clearFilters() {
    setSearchQuery('')
    setFilterStatus('')
    setFilterPlatform('')
    setFilterLocation('')
    setSortField('date-desc')
  }

  return {
    filtered, counts,
    searchQuery, setSearchQuery,
    filterStatus, setFilterStatus,
    filterPlatform, setFilterPlatform,
    filterLocation, setFilterLocation,
    sortField, setSortField,
    activeTab, setActiveTab,
    clearFilters,
  }
}
