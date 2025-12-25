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

const Residents = () => {
  const { t } = useLanguage()
  const [residents, setResidents] = useState([])
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', type: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedResident, setSelectedResident] = useState(null)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    unitId: '',
    type: 'tenant',
    idNumber: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    moveInDate: '',
  })

  useEffect(() => {
    loadResidents()
    loadUnits()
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
    setLoading(true)
    try {
      const { data } = await api.residents.getAll(filters)
      setResidents(data)
    } catch (error) {
      console.error('Failed to load residents:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'firstName',
      label: t('name'),
      render: (_, row) => `${row.firstName} ${row.lastName}`,
    },
    {
      key: 'email',
      label: t('email'),
    },
    {
      key: 'phone',
      label: t('phone'),
    },
    {
      key: 'unitNumber',
      label: t('unitNumber'),
    },
    {
      key: 'type',
      label: t('type'),
      render: (value) => (
        <Badge variant={value === 'owner' ? 'success' : 'info'}>
          {t(value)}
        </Badge>
      ),
    },
    {
      key: 'moveInDate',
      label: 'تاريخ الانتقال',
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
  ]

  const handleRowClick = (resident) => {
    setSelectedResident(resident)
    setFormData({
      firstName: resident.firstName || '',
      lastName: resident.lastName || '',
      email: resident.email || '',
      phone: resident.phone || '',
      unitId: resident.unitId?.toString() || '',
      type: resident.type || 'tenant',
      idNumber: resident.idNumber || '',
      emergencyContactName: resident.emergencyContact?.name || '',
      emergencyContactPhone: resident.emergencyContact?.phone || '',
      moveInDate: resident.moveInDate ? resident.moveInDate.split('T')[0] : '',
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
        emergencyContact: {
          name: formData.emergencyContactName,
          phone: formData.emergencyContactPhone,
        },
      }
      
      if (selectedResident) {
        await api.residents.update(selectedResident.id, submitData)
      } else {
        await api.residents.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedResident(null)
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        unitId: '',
        type: 'tenant',
        idNumber: '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        moveInDate: '',
      })
      loadResidents()
    } catch (error) {
      console.error('Failed to save resident:', error)
      alert('فشل حفظ الساكن')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedResident(null)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      unitId: '',
      type: 'tenant',
      idNumber: '',
      emergencyContactName: '',
      emergencyContactPhone: '',
      moveInDate: '',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('residents')}</h1>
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
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">{t('allTypes')}</option>
            <option value="owner">{t('owner')}</option>
            <option value="tenant">{t('tenant')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={residents} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedResident ? t('editResident') : t('addResident')}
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
            <FormField label="الاسم الأول" required>
              <Input
                value={formData.firstName}
                onChange={(e) => handleFormChange('firstName', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label="اسم العائلة" required>
              <Input
                value={formData.lastName}
                onChange={(e) => handleFormChange('lastName', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('email')} required>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleFormChange('email', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('phone')} required>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleFormChange('phone', e.target.value)}
                required
              />
            </FormField>
            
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
            
            <FormField label={t('type')} required>
              <select
                className="input"
                value={formData.type}
                onChange={(e) => handleFormChange('type', e.target.value)}
                required
              >
                <option value="owner">{t('owner')}</option>
                <option value="tenant">{t('tenant')}</option>
              </select>
            </FormField>
            
            <FormField label="رقم الهوية">
              <Input
                value={formData.idNumber}
                onChange={(e) => handleFormChange('idNumber', e.target.value)}
              />
            </FormField>
            
            <FormField label="تاريخ الانتقال">
              <Input
                type="date"
                value={formData.moveInDate}
                onChange={(e) => handleFormChange('moveInDate', e.target.value)}
              />
            </FormField>
            
            <FormField label="اسم جهة الاتصال للطوارئ" required>
              <Input
                value={formData.emergencyContactName}
                onChange={(e) => handleFormChange('emergencyContactName', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label="هاتف جهة الاتصال للطوارئ" required>
              <Input
                type="tel"
                value={formData.emergencyContactPhone}
                onChange={(e) => handleFormChange('emergencyContactPhone', e.target.value)}
                required
              />
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Residents
