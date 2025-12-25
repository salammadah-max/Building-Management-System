import React, { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from '../components/ui/Card'
import Table from '../components/ui/Table'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Modal from '../components/ui/Modal'
import FormField from '../components/ui/FormField'
import { api } from '../services/mockApi'
import './PageStyles.css'

const Expenses = () => {
  const { t, language } = useLanguage()
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '', category: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedExpense, setSelectedExpense] = useState(null)
  const [formData, setFormData] = useState({
    category: 'maintenance',
    description: '',
    amount: '',
    date: '',
    vendor: '',
    paymentMethod: 'bank_transfer',
  })

  useEffect(() => {
    loadExpenses()
  }, [filters])

  const loadExpenses = async () => {
    setLoading(true)
    try {
      const { data } = await api.expenses.getAll(filters)
      setExpenses(data)
    } catch (error) {
      console.error('Failed to load expenses:', error)
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'expenseNumber',
      label: t('expenseNumber'),
    },
    {
      key: 'category',
      label: t('category'),
      render: (value) => <span>{t(value)}</span>,
    },
    {
      key: 'description',
      label: t('description'),
    },
    {
      key: 'amount',
      label: t('amount'),
      render: (value) => `${value.toLocaleString()} ${language === 'ar' ? 'د.ع' : 'IQD'}`,
    },
    {
      key: 'date',
      label: t('date'),
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
    {
      key: 'vendor',
      label: t('vendor'),
    },
  ]

  const handleRowClick = (expense) => {
    setSelectedExpense(expense)
    setFormData({
      category: expense.category || 'maintenance',
      description: expense.description || '',
      amount: expense.amount || '',
      date: expense.date ? expense.date.split('T')[0] : '',
      vendor: expense.vendor || '',
      paymentMethod: expense.paymentMethod || 'bank_transfer',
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
        amount: parseInt(formData.amount),
      }
      
      if (selectedExpense) {
        await api.expenses.update(selectedExpense.id, submitData)
      } else {
        await api.expenses.create(submitData)
      }
      
      setIsModalOpen(false)
      setSelectedExpense(null)
      setFormData({
        category: 'maintenance',
        description: '',
        amount: '',
        date: '',
        vendor: '',
        paymentMethod: 'bank_transfer',
      })
      loadExpenses()
    } catch (error) {
      console.error('Failed to save expense:', error)
      alert('فشل حفظ المصروف')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedExpense(null)
    setFormData({
      category: 'maintenance',
      description: '',
      amount: '',
      date: '',
      vendor: '',
      paymentMethod: 'bank_transfer',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('expenses')}</h1>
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
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
          >
            <option value="">{t('allCategories')}</option>
            <option value="maintenance">{t('maintenance')}</option>
            <option value="utilities">{t('utilities')}</option>
            <option value="insurance">{t('insurance')}</option>
            <option value="staff">{t('staff')}</option>
            <option value="supplies">{t('supplies')}</option>
            <option value="other">{t('other')}</option>
          </select>
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={expenses} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedExpense(null)
        }}
        title={selectedExpense ? t('editExpense') : t('addExpense')}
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
            <FormField label={t('category')} required>
              <select
                className="input"
                value={formData.category}
                onChange={(e) => handleFormChange('category', e.target.value)}
                required
              >
                <option value="maintenance">{t('maintenance')}</option>
                <option value="utilities">{t('utilities')}</option>
                <option value="insurance">{t('insurance')}</option>
                <option value="staff">{t('staff')}</option>
                <option value="supplies">{t('supplies')}</option>
                <option value="other">{t('other')}</option>
              </select>
            </FormField>
            
            <FormField label={t('date')} required>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => handleFormChange('date', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('amount')} required style={{ gridColumn: '1 / -1' }}>
              <Input
                type="number"
                value={formData.amount}
                onChange={(e) => handleFormChange('amount', e.target.value)}
                required
              />
            </FormField>
            
            <FormField label={t('vendor')} required style={{ gridColumn: '1 / -1' }}>
              <Input
                value={formData.vendor}
                onChange={(e) => handleFormChange('vendor', e.target.value)}
                required
              />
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
            
            <FormField label="طريقة الدفع" required>
              <select
                className="input"
                value={formData.paymentMethod}
                onChange={(e) => handleFormChange('paymentMethod', e.target.value)}
                required
              >
                <option value="bank_transfer">تحويل بنكي</option>
                <option value="cash">نقد</option>
                <option value="check">شيك</option>
                <option value="credit_card">بطاقة ائتمان</option>
              </select>
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Expenses
