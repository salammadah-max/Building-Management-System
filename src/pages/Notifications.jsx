import React, { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import FormField from '../components/ui/FormField'
import Input from '../components/ui/Input'
import { api } from '../services/mockApi'
import './PageStyles.css'

const Notifications = () => {
  const { t } = useLanguage()
  const [notifications, setNotifications] = useState([])
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'announcement',
    target: 'all',
    priority: 'medium',
  })

  useEffect(() => {
    loadNotifications()
    loadUnits()
  }, [])

  const loadUnits = async () => {
    try {
      const { data } = await api.units.getAll()
      setUnits(data)
    } catch (error) {
      console.error('Failed to load units:', error)
    }
  }

  const loadNotifications = async () => {
    setLoading(true)
    try {
      const { data } = await api.notifications.getAll()
      setNotifications(data)
    } catch (error) {
      console.error('Failed to load notifications:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (id) => {
    try {
      await api.notifications.markAsRead(id)
      loadNotifications()
    } catch (error) {
      console.error('Failed to mark as read:', error)
    }
  }

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.notifications.create(formData)
      setIsModalOpen(false)
      setFormData({
        title: '',
        message: '',
        type: 'announcement',
        target: 'all',
        priority: 'medium',
      })
      loadNotifications()
    } catch (error) {
      console.error('Failed to create notification:', error)
      alert('فشل إنشاء الإشعار')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setFormData({
      title: '',
      message: '',
      type: 'announcement',
      target: 'all',
      priority: 'medium',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('notifications')}</h1>
        <div className="page-header-actions">
          <Button onClick={() => setIsModalOpen(true)}>{t('add')}</Button>
        </div>
      </div>

      <Card>
        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <div>
            {notifications.length === 0 ? (
              <p>{t('noData')}</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    style={{
                      padding: 'var(--spacing-md)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--border-radius-md)',
                      backgroundColor: notification.read ? 'var(--color-surface)' : 'var(--color-surface-hover)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xs)' }}>
                        <h3 style={{ margin: 0, fontSize: 'var(--font-size-base)', fontWeight: 'var(--font-weight-medium)' }}>
                          {notification.title}
                        </h3>
                        <Badge variant={notification.priority === 'urgent' ? 'error' : notification.priority === 'high' ? 'warning' : 'info'}>
                          {notification.type}
                        </Badge>
                      </div>
                      <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                        {notification.message}
                      </p>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-disabled)' }}>
                        {new Date(notification.createdAt).toLocaleString()}
                      </span>
                    </div>
                    {!notification.read && (
                      <Button size="sm" onClick={() => handleMarkAsRead(notification.id)}>
                        {t('markAsRead')}
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={t('createNotification')}
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={handleModalClose}>
              {t('cancel')}
            </Button>
            <Button onClick={handleSubmit}>
              {t('save')}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
            <FormField label={t('title')} required>
              <Input
                value={formData.title}
                onChange={(e) => handleFormChange('title', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('message')} required>
              <textarea
                className="input"
                value={formData.message}
                onChange={(e) => handleFormChange('message', e.target.value)}
                rows="4"
                required
              />
            </FormField>
            
            <FormField label={t('type')} required>
              <select
                className="input"
                value={formData.type}
                onChange={(e) => handleFormChange('type', e.target.value)}
                required
              >
                <option value="announcement">إعلان</option>
                <option value="payment">دفعة</option>
                <option value="maintenance">صيانة</option>
                <option value="contract">عقد</option>
                <option value="general">عام</option>
              </select>
            </FormField>
            
            <FormField label="الهدف" required>
              <select
                className="input"
                value={formData.target}
                onChange={(e) => handleFormChange('target', e.target.value)}
                required
              >
                <option value="all">الكل</option>
                {units.map((unit) => (
                  <option key={unit.id} value={`unit_${unit.id}`}>
                    {unit.unitNumber}
                  </option>
                ))}
              </select>
            </FormField>
            
            <FormField label={t('priority')} required>
              <select
                className="input"
                value={formData.priority}
                onChange={(e) => handleFormChange('priority', e.target.value)}
                required
              >
                <option value="low">{t('low')}</option>
                <option value="medium">{t('medium')}</option>
                <option value="high">{t('high')}</option>
                <option value="urgent">{t('urgent')}</option>
              </select>
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Notifications
