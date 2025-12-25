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

const Units = () => {
  const { t, language } = useLanguage()
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', status: '', type: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUnit, setSelectedUnit] = useState(null)
  const [formData, setFormData] = useState({
    unitNumber: '',
    floor: '',
    type: 'apartment',
    area: '',
    bedrooms: '',
    status: 'vacant',
    monthlyRent: '',
    owner: '',
    ownerPhone: '',
  })

  useEffect(() => {
    loadUnits()
  }, [filters])

  const loadUnits = async () => {
    setLoading(true)
    try {
      const { data } = await api.units.getAll(filters)
      setUnits(data)
    } catch (error) {
      console.error('Failed to load units:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'unitNumber',
      label: t('unitNumber'),
    },
    {
      key: 'floor',
      label: t('floor'),
    },
    {
      key: 'type',
      label: t('type'),
      render: (value) => <span>{t(value)}</span>,
    },
    {
      key: 'area',
      label: t('area'),
    },
    {
      key: 'status',
      label: t('status'),
      render: (value) => {
        const variants = {
          occupied: 'success',
          vacant: 'info',
          under_maintenance: 'warning',
        }
        return <Badge variant={variants[value] || 'info'}>{t(value)}</Badge>
      },
    },
    {
      key: 'monthlyRent',
      label: t('monthlyRent'),
      render: (value) => `${value.toLocaleString()} ${language === 'ar' ? 'د.ع' : 'IQD'}`,
    },
    {
      key: 'owner',
      label: t('owner'),
    },
  ]

  const handleRowClick = (unit) => {
    setSelectedUnit(unit)
    setFormData({
      unitNumber: unit.unitNumber || '',
      floor: unit.floor || '',
      type: unit.type || 'apartment',
      area: unit.area || '',
      bedrooms: unit.bedrooms || '',
      status: unit.status || 'vacant',
      monthlyRent: unit.monthlyRent || '',
      owner: unit.owner || '',
      ownerPhone: unit.ownerPhone || '',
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
        area: parseInt(formData.area),
        bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
        monthlyRent: parseInt(formData.monthlyRent),
        floor: parseInt(formData.floor),
      }
      
      if (selectedUnit) {
        await api.units.update(selectedUnit.id, submitData)
      } else {
        await api.units.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedUnit(null)
      setFormData({
        unitNumber: '',
        floor: '',
        type: 'apartment',
        area: '',
        bedrooms: '',
        status: 'vacant',
        monthlyRent: '',
        owner: '',
        ownerPhone: '',
      })
      loadUnits()
    } catch (error) {
      console.error('Failed to save unit:', error)
      alert('فشل حفظ الوحدة')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedUnit(null)
    setFormData({
      unitNumber: '',
      floor: '',
      type: 'apartment',
      area: '',
      bedrooms: '',
      status: 'vacant',
      monthlyRent: '',
      owner: '',
      ownerPhone: '',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('units')}</h1>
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
            <option value="occupied">{t('occupied')}</option>
            <option value="vacant">{t('vacant')}</option>
            <option value="under_maintenance">{t('under_maintenance')}</option>
          </select>
          <select
            className="input"
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">{t('allTypes')}</option>
            <option value="apartment">{t('apartment')}</option>
            <option value="office">{t('office')}</option>
            <option value="shop">{t('shop')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={units} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedUnit ? t('editUnit') : t('addUnit')}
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
            <FormField label="رقم الوحدة" required>
              <Input
                value={formData.unitNumber}
                onChange={(e) => handleFormChange('unitNumber', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('floor')} required>
              <Input
                type="number"
                value={formData.floor}
                onChange={(e) => handleFormChange('floor', e.target.value)}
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
                <option value="apartment">{t('apartment')}</option>
                <option value="office">{t('office')}</option>
                <option value="shop">{t('shop')}</option>
              </select>
            </FormField>
            
            <FormField label={t('area')} required>
              <Input
                type="number"
                value={formData.area}
                onChange={(e) => handleFormChange('area', e.target.value)}
                required
              />
            </FormField>
            
            {formData.type === 'apartment' && (
              <FormField label="عدد الغرف">
                <Input
                  type="number"
                  value={formData.bedrooms}
                  onChange={(e) => handleFormChange('bedrooms', e.target.value)}
                />
              </FormField>
            )}
            
            <FormField label={t('status')} required>
              <select
                className="input"
                value={formData.status}
                onChange={(e) => handleFormChange('status', e.target.value)}
                required
              >
                <option value="vacant">{t('vacant')}</option>
                <option value="occupied">{t('occupied')}</option>
                <option value="under_maintenance">{t('under_maintenance')}</option>
              </select>
            </FormField>
            
            <FormField label={t('monthlyRent')} required>
              <Input
                type="number"
                value={formData.monthlyRent}
                onChange={(e) => handleFormChange('monthlyRent', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('owner')} required>
              <Input
                value={formData.owner}
                onChange={(e) => handleFormChange('owner', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label="هاتف المالك" required>
              <Input
                type="tel"
                value={formData.ownerPhone}
                onChange={(e) => handleFormChange('ownerPhone', e.target.value)}
                required
              />
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Units
