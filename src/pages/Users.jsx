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

const Users = () => {
  const { t } = useLanguage()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: '' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'resident',
  })

  // Mock users data (in production, this would come from API)
  useEffect(() => {
    const mockUsers = [
      { id: 1, name: 'Super Admin', email: 'admin@bms.com', role: 'super_admin' },
      { id: 2, name: 'Building Manager', email: 'manager@bms.com', role: 'building_manager' },
      { id: 3, name: 'Accountant', email: 'accountant@bms.com', role: 'accountant' },
      { id: 4, name: 'Maintenance Staff', email: 'maintenance@bms.com', role: 'maintenance' },
      { id: 5, name: 'Security Guard', email: 'security@bms.com', role: 'security' },
    ]
    setLoading(true)
    setTimeout(() => {
      let filtered = mockUsers
      if (filters.search) {
        const search = filters.search.toLowerCase()
        filtered = filtered.filter((u) => 
          u.name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search) ||
          u.role.toLowerCase().includes(search)
        )
      }
      setUsers(filtered)
      setLoading(false)
    }, 300)
  }, [filters])

  const columns = [
    {
      key: 'name',
      label: t('name'),
    },
    {
      key: 'email',
      label: t('email'),
    },
    {
      key: 'role',
      label: t('role'),
      render: (value) => {
        const roleColors = {
          super_admin: 'error',
          building_manager: 'success',
          accountant: 'info',
          maintenance: 'warning',
          security: 'info',
          resident: 'info',
        }
        return (
          <Badge variant={roleColors[value] || 'info'}>
            {value.replace('_', ' ')}
          </Badge>
        )
      },
    },
  ]

  const handleRowClick = (user) => {
    setSelectedUser(user)
    setFormData({
      name: user.name || '',
      email: user.email || '',
      password: '',
      role: user.role || 'resident',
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
      // Mock save - في الإنتاج سيتم حفظ المستخدم
      alert('تم حفظ المستخدم بنجاح (Mock)')
      setIsModalOpen(false)
      setSelectedUser(null)
      setFormData({
        name: '',
        email: '',
        password: '',
        role: 'resident',
      })
      // Reload users
      const mockUsers = [
        { id: 1, name: 'Super Admin', email: 'admin@bms.com', role: 'super_admin' },
        { id: 2, name: 'Building Manager', email: 'manager@bms.com', role: 'building_manager' },
        { id: 3, name: 'Accountant', email: 'accountant@bms.com', role: 'accountant' },
        { id: 4, name: 'Maintenance Staff', email: 'maintenance@bms.com', role: 'maintenance' },
        { id: 5, name: 'Security Guard', email: 'security@bms.com', role: 'security' },
      ]
      setUsers(mockUsers)
    } catch (error) {
      console.error('Failed to save user:', error)
      alert('فشل حفظ المستخدم')
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedUser(null)
    setFormData({
      name: '',
      email: '',
      password: '',
      role: 'resident',
    })
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('users')}</h1>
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
        </div>

        {loading ? (
          <div>{t('loading')}</div>
        ) : (
          <Table columns={columns} data={users} onRowClick={handleRowClick} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedUser(null)
        }}
        title={selectedUser ? 'تعديل مستخدم' : 'إضافة مستخدم'}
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
            <FormField label={t('name')} required>
              <Input
                value={formData.name}
                onChange={(e) => handleFormChange('name', e.target.value)}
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
            
            <FormField label="كلمة المرور" required={!selectedUser}>
              <Input
                type="password"
                value={formData.password}
                onChange={(e) => handleFormChange('password', e.target.value)}
                required={!selectedUser}
                placeholder={selectedUser ? 'اتركها فارغة إذا لم تريد التغيير' : ''}
              />
            </FormField>
            
            <FormField label={t('role')} required>
              <select
                className="input"
                value={formData.role}
                onChange={(e) => handleFormChange('role', e.target.value)}
                required
              >
                <option value="super_admin">Super Admin</option>
                <option value="building_manager">Building Manager</option>
                <option value="accountant">Accountant</option>
                <option value="maintenance">Maintenance</option>
                <option value="security">Security</option>
                <option value="resident">Resident</option>
              </select>
            </FormField>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Users
