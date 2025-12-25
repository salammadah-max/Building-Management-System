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

const Payments = () => {
  const { t, language } = useLanguage()
  const [payments, setPayments] = useState([])
  const [contracts, setContracts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', status: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [formData, setFormData] = useState({
    contractId: '',
    amount: '',
    dueDate: '',
    paidDate: '',
    method: 'bank_transfer',
    status: 'pending',
    reference: '',
  })

  useEffect(() => {
    loadPayments()
    loadContracts()
  }, [filters])

  const loadContracts = async () => {
    try {
      const { data } = await api.contracts.getAll({ status: 'active' })
      setContracts(data)
    } catch (error) {
      console.error('Failed to load contracts:', error)
    }
  }

  const loadPayments = async () => {
    setLoading(true)
    try {
      const { data } = await api.payments.getAll(filters)
      setPayments(data)
    } catch (error) {
      console.error('Failed to load payments:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'paymentNumber',
      label: t('paymentNumber'),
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
      key: 'amount',
      label: t('amount'),
      render: (value) => `${value.toLocaleString()} ${language === 'ar' ? 'د.ع' : 'IQD'}`,
    },
    {
      key: 'dueDate',
      label: t('dueDate'),
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
    {
      key: 'paidDate',
      label: t('paidDate'),
      render: (value) => value ? new Date(value).toLocaleDateString('ar-SA') : '-',
    },
    {
      key: 'status',
      label: t('status'),
      render: (value) => {
        const variants = {
          completed: 'success',
          pending: 'warning',
          failed: 'error',
          refunded: 'info',
        }
        return <Badge variant={variants[value] || 'info'}>{t(value)}</Badge>
      },
    },
  ]

  const handleRowClick = (payment) => {
    setSelectedPayment(payment)
    setFormData({
      contractId: payment.contractId?.toString() || '',
      amount: payment.amount || '',
      dueDate: payment.dueDate ? payment.dueDate.split('T')[0] : '',
      paidDate: payment.paidDate ? payment.paidDate.split('T')[0] : '',
      method: payment.method || 'bank_transfer',
      status: payment.status || 'pending',
      reference: payment.reference || '',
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
        contractId: parseInt(formData.contractId),
        amount: parseInt(formData.amount),
        paidDate: formData.paidDate || null,
      }
      
      if (selectedPayment) {
        await api.payments.update(selectedPayment.id, submitData)
      } else {
        await api.payments.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedPayment(null)
      setFormData({
        contractId: '',
        amount: '',
        dueDate: '',
        paidDate: '',
        method: 'bank_transfer',
        status: 'pending',
        reference: '',
      })
      loadPayments()
    } catch (error) {
      console.error('Failed to save payment:', error)
      alert('فشل حفظ الدفعة')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedPayment(null)
    setFormData({
      contractId: '',
      amount: '',
      dueDate: '',
      paidDate: '',
      method: 'bank_transfer',
      status: 'pending',
      reference: '',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('payments')}</h1>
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
            <option value="completed">{t('completed')}</option>
            <option value="failed">{t('failed')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={payments} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedPayment(null)
        }}
        title={selectedPayment ? t('viewPayment') : t('addPayment')}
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
            <FormField label="رقم العقد" required>
              <select
                className="input"
                value={formData.contractId}
                onChange={(e) => handleFormChange('contractId', e.target.value)}
                required
              >
                <option value="">اختر العقد</option>
                {contracts.map((contract) => (
                  <option key={contract.id} value={contract.id}>
                    {contract.contractNumber} - {contract.residentName}
                  </option>
                ))}
              </select>
            </FormField>
            
            <FormField label={t('amount')} required>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) => handleFormChange('amount', e.target.value)}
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
            
            <FormField label={t('paidDate')}>
              <Input
                type="date"
                value={formData.paidDate}
                onChange={(e) => handleFormChange('paidDate', e.target.value)}
              />
            </FormField>
            
            <FormField label="طريقة الدفع" required>
              <select
                className="input"
                value={formData.method}
                onChange={(e) => handleFormChange('method', e.target.value)}
                required
              >
                <option value="bank_transfer">تحويل بنكي</option>
                <option value="cash">نقد</option>
                <option value="check">شيك</option>
                <option value="credit_card">بطاقة ائتمان</option>
              </select>
            </FormField>
            
            <FormField label={t('status')} required>
              <select
                className="input"
                value={formData.status}
                onChange={(e) => handleFormChange('status', e.target.value)}
                required
              >
                <option value="pending">{t('pending')}</option>
                <option value="completed">{t('completed')}</option>
                <option value="failed">{t('failed')}</option>
                <option value="refunded">{t('refunded')}</option>
              </select>
            </FormField>
            
            <FormField label="المرجع" style={{ gridColumn: '1 / -1' }}>
              <Input
                value={formData.reference}
                onChange={(e) => handleFormChange('reference', e.target.value)}
              />
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Payments
