import React, { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from '../components/ui/Card'
import Table from '../components/ui/Table'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Badge from '../components/ui/Badge'
import Modal from '../components/ui/Modal'
import FormField from '../components/ui/FormField'
import { api } from '../services/mockApi'
import './PageStyles.css'

const Maintenance = () => {
  const { t, language } = useLanguage()
  const [requests, setRequests] = useState([])
  const [units, setUnits] = useState([])
  const [residents, setResidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [formData, setFormData] = useState({
    unitId: '',
    residentId: '',
    type: 'plumbing',
    description: '',
    priority: 'medium',
  })

  useEffect(() => {
    loadRequests()
    loadUnits()
    loadResidents()
  }, [filters])

  const loadUnits = async () => {
    try {
      const { data } = await api.units.getAll()
      setUnits(data)
    } catch (error) {
      console.error('Failed to load units:', error)
    }
  }

  const loadResidents = async () => {
    try {
      const { data } = await api.residents.getAll()
      setResidents(data)
    } catch (error) {
      console.error('Failed to load residents:', error)
    }
  }

  const loadRequests = async () => {
    setLoading(true)
    try {
      const { data } = await api.maintenance.getAll(filters)
      setRequests(data)
    } catch (error) {
      console.error('Failed to load maintenance requests:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'requestNumber',
      label: t('requestNumber'),
    },
    {
      key: 'unitNumber',
      label: t('unitNumber'),
    },
    {
      key: 'residentName',
      label: t('residentName'),
    },
    {
      key: 'type',
      label: t('type'),
      render: (value) => <span>{t(value)}</span>,
    },
    {
      key: 'priority',
      label: t('priority'),
      render: (value) => {
        const variants = {
          urgent: 'error',
          high: 'warning',
          medium: 'info',
          low: 'success',
        }
        return <Badge variant={variants[value] || 'info'}>{t(value)}</Badge>
      },
    },
    {
      key: 'status',
      label: t('status'),
      render: (value) => {
        const variants = {
          completed: 'success',
          in_progress: 'warning',
          pending: 'info',
          cancelled: 'error',
        }
        return <Badge variant={variants[value] || 'info'}>{t(value)}</Badge>
      },
    },
    {
      key: 'requestedDate',
      label: t('requestedDate'),
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
  ]

  const handleRowClick = (request) => {
    setSelectedRequest(request)
    setFormData({
      unitId: request.unitId?.toString() || '',
      residentId: request.residentId?.toString() || '',
      type: request.type || 'plumbing',
      description: request.description || '',
      priority: request.priority || 'medium',
    })
    setIsModalOpen(true)
  }

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const submitData = {
        ...formData,
        unitId: parseInt(formData.unitId),
        residentId: parseInt(formData.residentId),
      }
      
      if (selectedRequest) {
        await api.maintenance.update(selectedRequest.id, submitData)
      } else {
        await api.maintenance.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedRequest(null)
      setFormData({
        unitId: '',
        residentId: '',
        type: 'plumbing',
        description: '',
        priority: 'medium',
      })
      loadRequests()
    } catch (error) {
      console.error('Failed to save maintenance request:', error)
      alert('فشل حفظ طلب الصيانة')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedRequest(null)
    setFormData({
      unitId: '',
      residentId: '',
      type: 'plumbing',
      description: '',
      priority: 'medium',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('maintenance')}</h1>
        <div className="page-header-actions">
          <Button onClick={() => setIsModalOpen(true)}>{t('add')}</Button>
        </div>
      </div>

      <Card>
        <div className="page-filters">
          <Input
            placeholder={t('search')}
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
          />
          <select
            className="input"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">{t('allStatuses')}</option>
            <option value="pending">{t('pending')}</option>
            <option value="in_progress">{t('in_progress')}</option>
            <option value="completed">{t('completed')}</option>
          </select>
          <select
            className="input"
            value={filters.priority}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
          >
            <option value="">{t('allPriorities')}</option>
            <option value="urgent">{t('urgent')}</option>
            <option value="high">{t('high')}</option>
            <option value="medium">{t('medium')}</option>
            <option value="low">{t('low')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={requests} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedRequest(null)
        }}
        title={selectedRequest ? t('viewMaintenanceRequest') : t('addMaintenanceRequest')}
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--spacing-sm)' }}>
            <FormField label={t('unitNumber')} required>
              <select
                className="input"
                value={formData.unitId}
                onChange={(e) => handleFormChange('unitId', e.target.value)}
                required
              >
                <option value="">اختر الوحدة</option>
                {units.map((unit) => (
                  <option key={unit.id} value={unit.id}>
                    {unit.unitNumber}
                  </option>
                ))}
              </select>
            </FormField>
            
            <FormField label={t('residentName')} required>
              <select
                className="input"
                value={formData.residentId}
                onChange={(e) => handleFormChange('residentId', e.target.value)}
                required
              >
                <option value="">اختر الساكن</option>
                {residents.map((resident) => (
                  <option key={resident.id} value={resident.id}>
                    {resident.firstName} {resident.lastName}
                  </option>
                ))}
              </select>
            </FormField>
            
            <FormField label={t('type')} required>
              <select
                className="input"
                value={formData.type}
                onChange={(e) => handleFormChange('type', e.target.value)}
                required
              >
                <option value="plumbing">{t('plumbing')}</option>
                <option value="electrical">{t('electrical')}</option>
                <option value="hvac">{t('hvac')}</option>
                <option value="cleaning">{t('cleaning')}</option>
                <option value="other">{t('other')}</option>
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
            
            <FormField label={t('description')} required style={{ gridColumn: '1 / -1' }}>
              <textarea
                className="input"
                value={formData.description}
                onChange={(e) => handleFormChange('description', e.target.value)}
                rows="4"
                required
              />
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Maintenance
