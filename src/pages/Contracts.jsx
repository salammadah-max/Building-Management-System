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

const Contracts = () => {
  const { t, language } = useLanguage()
  const [contracts, setContracts] = useState([])
  const [residents, setResidents] = useState([])
  const [units, setUnits] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', status: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedContract, setSelectedContract] = useState(null)
  const [formData, setFormData] = useState({
    residentId: '',
    unitId: '',
    startDate: '',
    endDate: '',
    monthlyRent: '',
    deposit: '',
    status: 'pending',
    terms: '',
    contractFile: null,
    contractFileName: '',
  })

  useEffect(() => {
    loadContracts()
    loadResidents()
    loadUnits()
  }, [filters])

  const loadResidents = async () => {
    try {
      const { data } = await api.residents.getAll()
      setResidents(data)
    } catch (error) {
      console.error('Failed to load residents:', error)
    }
  }

  const loadUnits = async () => {
    try {
      const { data } = await api.units.getAll()
      setUnits(data)
    } catch (error) {
      console.error('Failed to load units:', error)
    }
  }

  const loadContracts = async () => {
    setLoading(true)
    try {
      const { data } = await api.contracts.getAll(filters)
      setContracts(data)
    } catch (error) {
      console.error('Failed to load contracts:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'contractNumber',
      label: t('contractNumber'),
    },
    {
      key: 'residentName',
      label: t('residentName'),
    },
    {
      key: 'unitNumber',
      label: t('unitNumber'),
    },
    {
      key: 'startDate',
      label: t('startDate'),
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
    {
      key: 'endDate',
      label: t('endDate'),
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
    {
      key: 'monthlyRent',
      label: t('monthlyRent'),
      render: (value) => `${value.toLocaleString()} ${language === 'ar' ? 'د.ع' : 'IQD'}`,
    },
    {
      key: 'status',
      label: t('status'),
      render: (value) => {
        const variants = {
          active: 'success',
          pending: 'warning',
          expired: 'error',
        }
        return <Badge variant={variants[value] || 'info'}>{t(value)}</Badge>
      },
    },
  ]

  const handleRowClick = (contract) => {
    setSelectedContract(contract)
    setFormData({
      residentId: contract.residentId?.toString() || '',
      unitId: contract.unitId?.toString() || '',
      startDate: contract.startDate ? contract.startDate.split('T')[0] : '',
      endDate: contract.endDate ? contract.endDate.split('T')[0] : '',
      monthlyRent: contract.monthlyRent || '',
      deposit: contract.deposit || '',
      status: contract.status || 'pending',
      terms: contract.terms || '',
      contractFile: null,
      contractFileName: contract.contractFile || '',
    })
    setIsModalOpen(true)
  }

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData((prev) => ({
        ...prev,
        contractFile: file,
        contractFileName: file.name,
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const submitData = {
        residentId: parseInt(formData.residentId),
        unitId: parseInt(formData.unitId),
        monthlyRent: parseInt(formData.monthlyRent),
        deposit: parseInt(formData.deposit),
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: formData.status,
        terms: formData.terms,
        contractFile: formData.contractFileName,
      }
      
      // في الإنتاج، هنا سيتم رفع الملف إلى السيرفر
      if (formData.contractFile) {
        console.log('Uploading file:', formData.contractFile.name)
        // Simulate file upload
        submitData.contractFile = formData.contractFileName
      }
      
      if (selectedContract) {
        await api.contracts.update(selectedContract.id, submitData)
      } else {
        await api.contracts.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedContract(null)
      setFormData({
        residentId: '',
        unitId: '',
        startDate: '',
        endDate: '',
        monthlyRent: '',
        deposit: '',
        status: 'pending',
        terms: '',
        contractFile: null,
        contractFileName: '',
      })
      loadContracts()
      alert('تم حفظ العقد بنجاح')
    } catch (error) {
      console.error('Failed to save contract:', error)
      alert('فشل حفظ العقد')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedContract(null)
    setFormData({
      residentId: '',
      unitId: '',
      startDate: '',
      endDate: '',
      monthlyRent: '',
      deposit: '',
      status: 'pending',
      terms: '',
      contractFile: null,
      contractFileName: '',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('contracts')}</h1>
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
            <option value="active">{t('active')}</option>
            <option value="pending">{t('pending')}</option>
            <option value="expired">{t('expired')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={contracts} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={selectedContract ? t('editContract') : t('addContract')}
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
            
            <FormField label={t('startDate')} required>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) => handleFormChange('startDate', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('endDate')} required>
              <Input
                type="date"
                value={formData.endDate}
                onChange={(e) => handleFormChange('endDate', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('monthlyRent')} required>
              <Input
                type="number"
                value={formData.monthlyRent}
                onChange={(e) => handleFormChange('monthlyRent', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label="المبلغ المودع" required>
              <Input
                type="number"
                value={formData.deposit}
                onChange={(e) => handleFormChange('deposit', e.target.value)}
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
                <option value="active">{t('active')}</option>
                <option value="expired">{t('expired')}</option>
              </select>
            </FormField>
            
            <FormField label="الشروط والأحكام" style={{ gridColumn: '1 / -1' }}>
              <textarea
                className="input"
                value={formData.terms}
                onChange={(e) => handleFormChange('terms', e.target.value)}
                rows="4"
              />
            </FormField>
            
            <FormField label="رفع ملف العقد (PDF)" style={{ gridColumn: '1 / -1' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  style={{
                    padding: 'var(--spacing-sm)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--border-radius-md)',
                    fontSize: 'var(--font-size-sm)',
                    fontFamily: 'var(--font-family-primary)',
                  }}
                />
                {formData.contractFileName && (
                  <div style={{ 
                    padding: 'var(--spacing-sm)', 
                    background: 'var(--color-surface-hover)',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                    <span>📄 {formData.contractFileName}</span>
                    <Button 
                      type="button"
                      variant="outline" 
                      size="sm"
                      onClick={() => setFormData(prev => ({ ...prev, contractFile: null, contractFileName: '' }))}
                    >
                      حذف
                    </Button>
                  </div>
                )}
                {selectedContract?.contractFile && !formData.contractFile && (
                  <div style={{ 
                    padding: 'var(--spacing-sm)', 
                    background: 'var(--color-info-light)',
                    borderRadius: 'var(--border-radius-sm)',
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-info)',
                  }}>
                    📄 الملف الحالي: {selectedContract.contractFile}
                  </div>
                )}
              </div>
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Contracts
