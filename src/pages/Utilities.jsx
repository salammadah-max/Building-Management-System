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

const Utilities = () => {
  const { t, language } = useLanguage()
  const [utilities, setUtilities] = useState([])
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', type: '', status: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUtility, setSelectedUtility] = useState(null)
  const [formData, setFormData] = useState({
    unitId: '',
    type: 'electricity',
    reading: '',
    previousReading: '',
    billingDate: '',
    dueDate: '',
    status: 'pending',
  })

  useEffect(() => {
    loadUtilities()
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

  const loadUtilities = async () => {
    setLoading(true)
    try {
      const { data } = await api.utilities.getAll(filters)
      setUtilities(data)
    } catch (error) {
      console.error('Failed to load utilities:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'utilityNumber',
      label: t('utilityNumber'),
    },
    {
      key: 'unitNumber',
      label: t('unitNumber'),
    },
    {
      key: 'type',
      label: t('type'),
      render: (value) => <span>{t(value)}</span>,
    },
    {
      key: 'reading',
      label: t('reading'),
    },
    {
      key: 'consumption',
      label: t('consumption'),
    },
    {
      key: 'amount',
      label: t('amount'),
      render: (value) => `${value.toLocaleString()} ${language === 'ar' ? 'د.ع' : 'IQD'}`,
    },
    {
      key: 'billingDate',
      label: t('billingDate'),
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
    {
      key: 'status',
      label: t('status'),
      render: (value) => (
        <Badge variant={value === 'paid' ? 'success' : 'warning'}>{t(value)}</Badge>
      ),
    },
  ]

  const handleRowClick = (utility) => {
    setSelectedUtility(utility)
    setFormData({
      unitId: utility.unitId?.toString() || '',
      type: utility.type || 'electricity',
      reading: utility.reading || '',
      previousReading: utility.previousReading || '',
      billingDate: utility.billingDate ? utility.billingDate.split('T')[0] : '',
      dueDate: utility.dueDate ? utility.dueDate.split('T')[0] : '',
      status: utility.status || 'pending',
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
        reading: parseInt(formData.reading),
        previousReading: parseInt(formData.previousReading),
        consumption: parseInt(formData.reading) - parseInt(formData.previousReading),
        amount: (parseInt(formData.reading) - parseInt(formData.previousReading)) * 2, // Mock calculation
      }
      
      if (selectedUtility) {
        await api.utilities.update(selectedUtility.id, submitData)
      } else {
        await api.utilities.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedUtility(null)
      setFormData({
        unitId: '',
        type: 'electricity',
        reading: '',
        previousReading: '',
        billingDate: '',
        dueDate: '',
        status: 'pending',
      })
      loadUtilities()
    } catch (error) {
      console.error('Failed to save utility:', error)
      alert('فشل حفظ المرافق')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedUtility(null)
    setFormData({
      unitId: '',
      type: 'electricity',
      reading: '',
      previousReading: '',
      billingDate: '',
      dueDate: '',
      status: 'pending',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('utilities')}</h1>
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
            <option value="electricity">{t('electricity')}</option>
            <option value="water">{t('water')}</option>
            <option value="gas">{t('gas')}</option>
            <option value="internet">{t('internet')}</option>
            <option value="trash">{t('trash')}</option>
          </select>
          <select
            className="input"
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">{t('allStatuses')}</option>
            <option value="paid">{t('paid')}</option>
            <option value="pending">{t('pending')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={utilities} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedUtility(null)
        }}
        title={selectedUtility ? t('viewUtility') : t('addUtility')}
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
            
            <FormField label={t('type')} required>
              <select
                className="input"
                value={formData.type}
                onChange={(e) => handleFormChange('type', e.target.value)}
                required
              >
                <option value="electricity">{t('electricity')}</option>
                <option value="water">{t('water')}</option>
                <option value="gas">{t('gas')}</option>
                <option value="internet">{t('internet')}</option>
                <option value="trash">{t('trash')}</option>
              </select>
            </FormField>
            
            <FormField label={t('previousReading')} required>
              <Input
                type="number"
                value={formData.previousReading}
                onChange={(e) => handleFormChange('previousReading', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('reading')} required>
              <Input
                type="number"
                value={formData.reading}
                onChange={(e) => handleFormChange('reading', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('billingDate')} required>
              <Input
                type="date"
                value={formData.billingDate}
                onChange={(e) => handleFormChange('billingDate', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('dueDate')} required>
              <Input
                type="date"
                value={formData.dueDate}
                onChange={(e) => handleFormChange('dueDate', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('status')} required>
              <select
                className="input"
                value={formData.status}
                onChange={(e) => handleFormChange('status', e.target.value)}
                required
              >
                <option value="pending">{t('pending')}</option>
                <option value="paid">{t('paid')}</option>
              </select>
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Utilities
