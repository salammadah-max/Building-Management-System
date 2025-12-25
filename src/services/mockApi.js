// Mock API Service
// In production, replace with actual API endpoints

// Simulate API delay
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

// Mock data storage (in production, this would be a real database)
let mockData = {
  units: [],
  residents: [],
  contracts: [],
  payments: [],
  expenses: [],
  maintenanceRequests: [],
  utilities: [],
  notifications: [],
  users: [],
}

// Initialize with sample data
const initializeMockData = () => {
  if (mockData.units.length > 0) return // Already initialized

  // Units
  const unitTypes = ['apartment', 'office', 'shop']
  const unitStatuses = ['occupied', 'vacant', 'under_maintenance']
  
  for (let i = 1; i <= 50; i++) {
    mockData.units.push({
      id: i,
      unitNumber: `${Math.floor(i / 10) + 1}${String(i % 10 || 10).padStart(2, '0')}`,
      floor: Math.floor(i / 10) + 1,
      type: unitTypes[i % 3],
      area: 80 + Math.floor(Math.random() * 120),
      bedrooms: unitTypes[i % 3] === 'apartment' ? (i % 3) + 1 : null,
      status: unitStatuses[i % 3],
      monthlyRent: 2000 + Math.floor(Math.random() * 5000),
      owner: `مالك ${i}`,
      ownerPhone: `07${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      createdAt: new Date(2024, 0, i).toISOString(),
    })
  }

  // Residents
  const firstNames = ['أحمد', 'محمد', 'فاطمة', 'علي', 'سارة', 'عمر', 'ليلى', 'خالد', 'زينب', 'حسين', 'نورا', 'يوسف']
  const lastNames = ['الصالحي', 'الرشيد', 'العبيدي', 'الزهراني', 'الغامدي', 'الشمراني', 'الجبوري', 'البغدادي', 'البصري', 'الموصلي']
  
  for (let i = 1; i <= 30; i++) {
    mockData.residents.push({
      id: i,
      firstName: firstNames[i % firstNames.length],
      lastName: lastNames[i % lastNames.length],
      email: `resident${i}@example.com`,
      phone: `07${Math.floor(Math.random() * 900000000) + 100000000}`,
      unitId: i,
      unitNumber: mockData.units[i - 1]?.unitNumber,
      type: i % 3 === 0 ? 'owner' : 'tenant',
      idNumber: `${Math.floor(Math.random() * 900000) + 100000}`,
      emergencyContact: {
        name: `جهة اتصال طارئة ${i}`,
        phone: `07${Math.floor(Math.random() * 900000000) + 100000000}`,
      },
      moveInDate: new Date(2024, Math.floor(i / 5), (i % 28) + 1).toISOString(),
      createdAt: new Date(2024, 0, i).toISOString(),
    })
  }

  // Contracts
  for (let i = 1; i <= 25; i++) {
    const startDate = new Date(2024, Math.floor(i / 5), (i % 28) + 1)
    const endDate = new Date(startDate)
    endDate.setFullYear(endDate.getFullYear() + 1)
    
    mockData.contracts.push({
      id: i,
      contractNumber: `CNT-${String(i).padStart(6, '0')}`,
      residentId: i,
      residentName: mockData.residents[i - 1]?.firstName + ' ' + mockData.residents[i - 1]?.lastName,
      unitId: i,
      unitNumber: mockData.units[i - 1]?.unitNumber,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      monthlyRent: mockData.units[i - 1]?.monthlyRent || 3000,
      deposit: (mockData.units[i - 1]?.monthlyRent || 3000) * 2,
      status: i % 4 === 0 ? 'expired' : i % 3 === 0 ? 'pending' : 'active',
      terms: 'شروط العقد القياسية تنطبق',
      createdAt: new Date(2024, 0, i).toISOString(),
    })
  }

  // Payments
  const paymentMethods = ['bank_transfer', 'cash', 'check', 'credit_card']
  const paymentStatuses = ['pending', 'completed', 'failed', 'refunded']
  
  for (let i = 1; i <= 100; i++) {
    const contract = mockData.contracts[i % mockData.contracts.length]
    mockData.payments.push({
      id: i,
      paymentNumber: `PAY-${String(i).padStart(6, '0')}`,
      contractId: contract?.id,
      residentId: contract?.residentId,
      residentName: contract?.residentName,
      unitId: contract?.unitId,
      unitNumber: contract?.unitNumber,
      amount: contract?.monthlyRent || 3000,
      dueDate: new Date(2024, Math.floor(i / 12), (i % 28) + 1).toISOString(),
      paidDate: i % 3 === 0 ? null : new Date(2024, Math.floor(i / 12), (i % 28) + 2).toISOString(),
      method: paymentMethods[i % paymentMethods.length],
      status: paymentStatuses[i % paymentStatuses.length],
      reference: `REF-${Math.floor(Math.random() * 1000000)}`,
      createdAt: new Date(2024, Math.floor(i / 12), (i % 28) + 1).toISOString(),
    })
  }

  // Expenses
  const expenseCategories = ['maintenance', 'utilities', 'insurance', 'staff', 'supplies', 'other']
  
  for (let i = 1; i <= 60; i++) {
    mockData.expenses.push({
      id: i,
      expenseNumber: `EXP-${String(i).padStart(6, '0')}`,
      category: expenseCategories[i % expenseCategories.length],
      description: `وصف المصروف ${i}`,
      amount: 500 + Math.floor(Math.random() * 5000),
      date: new Date(2024, Math.floor(i / 30), (i % 28) + 1).toISOString(),
      vendor: `مورد ${i % 10}`,
      paymentMethod: paymentMethods[i % paymentMethods.length],
      receipt: i % 3 === 0 ? `receipt-${i}.pdf` : null,
      approvedBy: i % 2 === 0 ? 'مدير المبنى' : null,
      createdAt: new Date(2024, Math.floor(i / 30), (i % 28) + 1).toISOString(),
    })
  }

  // Maintenance Requests
  const maintenanceTypes = ['plumbing', 'electrical', 'hvac', 'cleaning', 'other']
  const maintenanceStatuses = ['pending', 'in_progress', 'completed', 'cancelled']
  const maintenancePriorities = ['low', 'medium', 'high', 'urgent']
  
  for (let i = 1; i <= 40; i++) {
    mockData.maintenanceRequests.push({
      id: i,
      requestNumber: `MNT-${String(i).padStart(6, '0')}`,
      unitId: i % mockData.units.length + 1,
      unitNumber: mockData.units[i % mockData.units.length]?.unitNumber,
      residentId: i % mockData.residents.length + 1,
      residentName: mockData.residents[i % mockData.residents.length]?.firstName + ' ' + mockData.residents[i % mockData.residents.length]?.lastName,
      type: maintenanceTypes[i % maintenanceTypes.length],
      description: `وصف مشكلة الصيانة ${i}`,
      priority: maintenancePriorities[i % maintenancePriorities.length],
      status: maintenanceStatuses[i % maintenanceStatuses.length],
      assignedTo: i % 2 === 0 ? 'فريق الصيانة' : null,
      requestedDate: new Date(2024, Math.floor(i / 30), (i % 28) + 1).toISOString(),
      completedDate: i % 3 === 0 ? new Date(2024, Math.floor(i / 30), (i % 28) + 3).toISOString() : null,
      cost: i % 3 === 0 ? 100 + Math.floor(Math.random() * 1000) : null,
      createdAt: new Date(2024, Math.floor(i / 30), (i % 28) + 1).toISOString(),
    })
  }

  // Utilities
  const utilityTypes = ['electricity', 'water', 'gas', 'internet', 'trash']
  
  for (let i = 1; i <= 30; i++) {
    mockData.utilities.push({
      id: i,
      utilityNumber: `UTL-${String(i).padStart(6, '0')}`,
      unitId: i % mockData.units.length + 1,
      unitNumber: mockData.units[i % mockData.units.length]?.unitNumber,
      type: utilityTypes[i % utilityTypes.length],
      reading: 1000 + Math.floor(Math.random() * 5000),
      previousReading: 900 + Math.floor(Math.random() * 4500),
      consumption: Math.floor(Math.random() * 500),
      amount: 50 + Math.floor(Math.random() * 500),
      billingDate: new Date(2024, Math.floor(i / 6), (i % 28) + 1).toISOString(),
      dueDate: new Date(2024, Math.floor(i / 6), (i % 28) + 15).toISOString(),
      status: i % 3 === 0 ? 'paid' : 'pending',
      createdAt: new Date(2024, Math.floor(i / 6), (i % 28) + 1).toISOString(),
    })
  }

  // Notifications
  const notificationTypes = ['announcement', 'payment', 'maintenance', 'contract', 'general']
  
  for (let i = 1; i <= 20; i++) {
    mockData.notifications.push({
      id: i,
      title: `إشعار ${i}`,
      message: `هذه رسالة الإشعار ${i}`,
      type: notificationTypes[i % notificationTypes.length],
      target: i % 2 === 0 ? 'all' : `unit_${i % mockData.units.length + 1}`,
      priority: maintenancePriorities[i % maintenancePriorities.length],
      read: i % 3 === 0,
      createdAt: new Date(2024, 0, i).toISOString(),
    })
  }
}

// Initialize on first import
initializeMockData()

// Generic CRUD operations
export const api = {
  // Units
  units: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.units]
      
      if (filters.status) {
        data = data.filter((u) => u.status === filters.status)
      }
      if (filters.type) {
        data = data.filter((u) => u.type === filters.type)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((u) => 
          u.unitNumber.toLowerCase().includes(search) ||
          u.owner.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.units.find((u) => u.id === parseInt(id))
    },
    create: async (unit) => {
      await delay()
      const newUnit = {
        ...unit,
        id: mockData.units.length + 1,
        createdAt: new Date().toISOString(),
      }
      mockData.units.push(newUnit)
      return newUnit
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.units.findIndex((u) => u.id === parseInt(id))
      if (index === -1) throw new Error('Unit not found')
      mockData.units[index] = { ...mockData.units[index], ...updates }
      return mockData.units[index]
    },
    delete: async (id) => {
      await delay()
      const index = mockData.units.findIndex((u) => u.id === parseInt(id))
      if (index === -1) throw new Error('Unit not found')
      mockData.units.splice(index, 1)
      return { success: true }
    },
  },

  // Residents
  residents: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.residents]
      
      if (filters.type) {
        data = data.filter((r) => r.type === filters.type)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((r) => 
          r.firstName.toLowerCase().includes(search) ||
          r.lastName.toLowerCase().includes(search) ||
          r.email.toLowerCase().includes(search) ||
          r.unitNumber?.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.residents.find((r) => r.id === parseInt(id))
    },
    create: async (resident) => {
      await delay()
      const newResident = {
        ...resident,
        id: mockData.residents.length + 1,
        createdAt: new Date().toISOString(),
      }
      mockData.residents.push(newResident)
      return newResident
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.residents.findIndex((r) => r.id === parseInt(id))
      if (index === -1) throw new Error('Resident not found')
      mockData.residents[index] = { ...mockData.residents[index], ...updates }
      return mockData.residents[index]
    },
    delete: async (id) => {
      await delay()
      const index = mockData.residents.findIndex((r) => r.id === parseInt(id))
      if (index === -1) throw new Error('Resident not found')
      mockData.residents.splice(index, 1)
      return { success: true }
    },
  },

  // Contracts
  contracts: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.contracts]
      
      if (filters.status) {
        data = data.filter((c) => c.status === filters.status)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((c) => 
          c.contractNumber.toLowerCase().includes(search) ||
          c.residentName.toLowerCase().includes(search) ||
          c.unitNumber.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.contracts.find((c) => c.id === parseInt(id))
    },
    create: async (contract) => {
      await delay()
      const resident = mockData.residents.find(r => r.id === contract.residentId)
      const unit = mockData.units.find(u => u.id === contract.unitId)
      const newContract = {
        ...contract,
        id: mockData.contracts.length + 1,
        contractNumber: `CNT-${String(mockData.contracts.length + 1).padStart(6, '0')}`,
        residentName: resident ? `${resident.firstName} ${resident.lastName}` : '',
        unitNumber: unit?.unitNumber || '',
        createdAt: new Date().toISOString(),
      }
      mockData.contracts.push(newContract)
      return newContract
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.contracts.findIndex((c) => c.id === parseInt(id))
      if (index === -1) throw new Error('Contract not found')
      mockData.contracts[index] = { ...mockData.contracts[index], ...updates }
      return mockData.contracts[index]
    },
  },

  // Payments
  payments: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.payments]
      
      if (filters.status) {
        data = data.filter((p) => p.status === filters.status)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((p) => 
          p.paymentNumber.toLowerCase().includes(search) ||
          p.residentName.toLowerCase().includes(search) ||
          p.unitNumber.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.payments.find((p) => p.id === parseInt(id))
    },
    create: async (payment) => {
      await delay()
      const contract = mockData.contracts.find(c => c.id === payment.contractId)
      const newPayment = {
        ...payment,
        id: mockData.payments.length + 1,
        paymentNumber: `PAY-${String(mockData.payments.length + 1).padStart(6, '0')}`,
        residentName: contract?.residentName || '',
        unitNumber: contract?.unitNumber || '',
        residentId: contract?.residentId || payment.residentId,
        unitId: contract?.unitId || payment.unitId,
        createdAt: new Date().toISOString(),
      }
      mockData.payments.push(newPayment)
      return newPayment
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.payments.findIndex((p) => p.id === parseInt(id))
      if (index === -1) throw new Error('Payment not found')
      mockData.payments[index] = { ...mockData.payments[index], ...updates }
      return mockData.payments[index]
    },
  },

  // Expenses
  expenses: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.expenses]
      
      if (filters.category) {
        data = data.filter((e) => e.category === filters.category)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((e) => 
          e.description.toLowerCase().includes(search) ||
          e.vendor.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.expenses.find((e) => e.id === parseInt(id))
    },
    create: async (expense) => {
      await delay()
      const newExpense = {
        ...expense,
        id: mockData.expenses.length + 1,
        expenseNumber: `EXP-${String(mockData.expenses.length + 1).padStart(6, '0')}`,
        createdAt: new Date().toISOString(),
      }
      mockData.expenses.push(newExpense)
      return newExpense
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.expenses.findIndex((e) => e.id === parseInt(id))
      if (index === -1) throw new Error('Expense not found')
      mockData.expenses[index] = { ...mockData.expenses[index], ...updates }
      return mockData.expenses[index]
    },
    delete: async (id) => {
      await delay()
      const index = mockData.expenses.findIndex((e) => e.id === parseInt(id))
      if (index === -1) throw new Error('Expense not found')
      mockData.expenses.splice(index, 1)
      return { success: true }
    },
  },

  // Maintenance Requests
  maintenance: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.maintenanceRequests]
      
      if (filters.status) {
        data = data.filter((m) => m.status === filters.status)
      }
      if (filters.priority) {
        data = data.filter((m) => m.priority === filters.priority)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((m) => 
          m.requestNumber.toLowerCase().includes(search) ||
          m.residentName.toLowerCase().includes(search) ||
          m.unitNumber.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.maintenanceRequests.find((m) => m.id === parseInt(id))
    },
    create: async (request) => {
      await delay()
      const resident = mockData.residents.find(r => r.id === request.residentId)
      const unit = mockData.units.find(u => u.id === request.unitId)
      const newRequest = {
        ...request,
        id: mockData.maintenanceRequests.length + 1,
        requestNumber: `MNT-${String(mockData.maintenanceRequests.length + 1).padStart(6, '0')}`,
        residentName: resident ? `${resident.firstName} ${resident.lastName}` : '',
        unitNumber: unit?.unitNumber || '',
        status: 'pending',
        requestedDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      }
      mockData.maintenanceRequests.push(newRequest)
      return newRequest
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.maintenanceRequests.findIndex((m) => m.id === parseInt(id))
      if (index === -1) throw new Error('Maintenance request not found')
      mockData.maintenanceRequests[index] = { ...mockData.maintenanceRequests[index], ...updates }
      return mockData.maintenanceRequests[index]
    },
  },

  // Utilities
  utilities: {
    getAll: async (filters = {}) => {
      await delay()
      let data = [...mockData.utilities]
      
      if (filters.type) {
        data = data.filter((u) => u.type === filters.type)
      }
      if (filters.status) {
        data = data.filter((u) => u.status === filters.status)
      }
      if (filters.search) {
        const search = filters.search.toLowerCase()
        data = data.filter((u) => 
          u.unitNumber.toLowerCase().includes(search) ||
          u.utilityNumber.toLowerCase().includes(search)
        )
      }
      
      return { data, total: data.length }
    },
    getById: async (id) => {
      await delay()
      return mockData.utilities.find((u) => u.id === parseInt(id))
    },
    create: async (utility) => {
      await delay()
      const unit = mockData.units.find(u => u.id === utility.unitId)
      const newUtility = {
        ...utility,
        id: mockData.utilities.length + 1,
        utilityNumber: `UTL-${String(mockData.utilities.length + 1).padStart(6, '0')}`,
        unitNumber: unit?.unitNumber || '',
        createdAt: new Date().toISOString(),
      }
      mockData.utilities.push(newUtility)
      return newUtility
    },
    update: async (id, updates) => {
      await delay()
      const index = mockData.utilities.findIndex((u) => u.id === parseInt(id))
      if (index === -1) throw new Error('Utility not found')
      mockData.utilities[index] = { ...mockData.utilities[index], ...updates }
      return mockData.utilities[index]
    },
  },

  // Notifications
  notifications: {
    getAll: async () => {
      await delay()
      return { data: [...mockData.notifications], total: mockData.notifications.length }
    },
    create: async (notification) => {
      await delay()
      const newNotification = {
        ...notification,
        id: mockData.notifications.length + 1,
        read: false,
        createdAt: new Date().toISOString(),
      }
      mockData.notifications.push(newNotification)
      return newNotification
    },
    markAsRead: async (id) => {
      await delay()
      const notification = mockData.notifications.find((n) => n.id === parseInt(id))
      if (notification) {
        notification.read = true
      }
      return notification
    },
  },

  // Dashboard Stats
  dashboard: {
    getStats: async () => {
      await delay()
      const totalUnits = mockData.units.length
      const occupiedUnits = mockData.units.filter((u) => u.status === 'occupied').length
      const totalResidents = mockData.residents.length
      const activeContracts = mockData.contracts.filter((c) => c.status === 'active').length
      
      const thisMonthPayments = mockData.payments.filter((p) => {
        const paymentDate = new Date(p.paidDate || p.dueDate)
        const now = new Date()
        return paymentDate.getMonth() === now.getMonth() && 
               paymentDate.getFullYear() === now.getFullYear() &&
               p.status === 'completed'
      })
      const monthlyRevenue = thisMonthPayments.reduce((sum, p) => sum + p.amount, 0)
      
      const pendingPayments = mockData.payments.filter((p) => p.status === 'pending').length
      const activeMaintenance = mockData.maintenanceRequests.filter((m) => 
        m.status === 'pending' || m.status === 'in_progress'
      ).length
      
      const upcomingContracts = mockData.contracts.filter((c) => {
        if (c.status !== 'active') return false
        const endDate = new Date(c.endDate)
        const now = new Date()
        const daysUntilEnd = (endDate - now) / (1000 * 60 * 60 * 24)
        return daysUntilEnd > 0 && daysUntilEnd <= 30
      }).length

      return {
        totalUnits,
        occupiedUnits,
        vacantUnits: totalUnits - occupiedUnits,
        totalResidents,
        activeContracts,
        monthlyRevenue,
        pendingPayments,
        activeMaintenance,
        upcomingContracts,
      }
    },
  },
}

export default api
