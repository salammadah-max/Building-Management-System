import React, { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import StatCard from '../components/ui/StatCard'
import Card from '../components/ui/Card'
import { api } from '../services/mockApi'
import './Dashboard.css'

const Dashboard = () => {
  const { t, language } = useLanguage()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const data = await api.dashboard.getStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to load dashboard stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div>{t('loading')}</div>
  }

  if (!stats) {
    return <div>فشل تحميل بيانات لوحة التحكم</div>
  }

  const formatCurrency = (amount) => {
    return `${amount.toLocaleString('ar-IQ')} ${language === 'ar' ? 'د.ع' : 'IQD'}`
  }

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>{t('dashboard')}</h1>
      </div>

      <div className="dashboard-stats">
        <StatCard
          title={t('totalUnits')}
          value={stats.totalUnits}
          icon="🏢"
        />
        <StatCard
          title={t('totalResidents')}
          value={stats.totalResidents}
          icon="👥"
        />
        <StatCard
          title={t('monthlyRevenue')}
          value={formatCurrency(stats.monthlyRevenue)}
          icon="💰"
        />
        <StatCard
          title={t('pendingPayments')}
          value={stats.pendingPayments}
          icon="💳"
        />
        <StatCard
          title={t('activeMaintenance')}
          value={stats.activeMaintenance}
          icon="🔧"
        />
        <StatCard
          title={t('upcomingContracts')}
          value={stats.upcomingContracts}
          icon="📄"
        />
      </div>

      <div className="dashboard-grid">
        <Card title={t('recentPayments')}>
          <RecentPayments />
        </Card>
        <Card title={t('recentMaintenance')}>
          <RecentMaintenance />
        </Card>
      </div>
    </div>
  )
}

const RecentPayments = () => {
  const { language, t } = useLanguage()
  const [payments, setPayments] = useState([])

  useEffect(() => {
    loadPayments()
  }, [])

  const loadPayments = async () => {
    try {
      const { data } = await api.payments.getAll({ status: 'pending' })
      setPayments(data.slice(0, 5))
    } catch (error) {
      console.error('Failed to load payments:', error)
    }
  }

  return (
    <div>
      {payments.length === 0 ? (
        <p>{t('noPendingPayments')}</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {payments.map((payment) => (
            <li key={payment.id} style={{ padding: 'var(--spacing-sm) 0', borderBottom: '1px solid var(--color-border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{payment.residentName} - {payment.unitNumber}</span>
                <span style={{ fontWeight: 'var(--font-weight-medium)' }}>
                  {payment.amount.toLocaleString()} {language === 'ar' ? 'د.ع' : 'IQD'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const RecentMaintenance = () => {
  const { t } = useLanguage()
  const [requests, setRequests] = useState([])

  useEffect(() => {
    loadRequests()
  }, [])

  const loadRequests = async () => {
    try {
      const { data } = await api.maintenance.getAll({ status: 'pending' })
      setRequests(data.slice(0, 5))
    } catch (error) {
      console.error('Failed to load maintenance requests:', error)
    }
  }

  return (
    <div>
      {requests.length === 0 ? (
        <p>{t('noPendingMaintenance')}</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {requests.map((request) => (
            <li key={request.id} style={{ padding: 'var(--spacing-sm) 0', borderBottom: '1px solid var(--color-border-light)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{request.unitNumber} - {t(request.type)}</span>
                <span className={`badge badge-${request.priority === 'urgent' ? 'error' : request.priority === 'high' ? 'warning' : 'info'}`}>
                  {t(request.priority)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Dashboard
