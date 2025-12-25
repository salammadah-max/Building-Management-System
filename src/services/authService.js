// Mock authentication service
// In production, replace with actual API calls

const ROLES = {
  SUPER_ADMIN: 'super_admin',
  BUILDING_MANAGER: 'building_manager',
  ACCOUNTANT: 'accountant',
  MAINTENANCE: 'maintenance',
  SECURITY: 'security',
  RESIDENT: 'resident',
}

const ROLE_PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: ['*'], // All permissions
  [ROLES.BUILDING_MANAGER]: [
    'units.view', 'units.create', 'units.edit', 'units.delete',
    'residents.view', 'residents.create', 'residents.edit', 'residents.delete',
    'contracts.view', 'contracts.create', 'contracts.edit',
    'maintenance.view', 'maintenance.create', 'maintenance.edit',
    'notifications.create', 'reports.view',
  ],
  [ROLES.ACCOUNTANT]: [
    'payments.view', 'payments.create', 'payments.edit',
    'expenses.view', 'expenses.create', 'expenses.edit', 'expenses.delete',
    'contracts.view', 'reports.view',
  ],
  [ROLES.MAINTENANCE]: [
    'maintenance.view', 'maintenance.create', 'maintenance.edit',
    'units.view',
  ],
  [ROLES.SECURITY]: [
    'residents.view', 'units.view',
  ],
  [ROLES.RESIDENT]: [
    'units.view', 'contracts.view', 'payments.view', 'maintenance.create',
  ],
}

// Mock users database
const MOCK_USERS = [
  {
    id: 1,
    email: 'admin@bms.com',
    password: 'admin123',
    name: 'المسؤول العام',
    role: ROLES.SUPER_ADMIN,
    avatar: null,
  },
  {
    id: 2,
    email: 'manager@bms.com',
    password: 'manager123',
    name: 'مدير المبنى',
    role: ROLES.BUILDING_MANAGER,
    avatar: null,
  },
  {
    id: 3,
    email: 'accountant@bms.com',
    password: 'accountant123',
    name: 'محاسب',
    role: ROLES.ACCOUNTANT,
    avatar: null,
  },
]

export const login = async (email, password) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const user = MOCK_USERS.find(
    (u) => u.email === email && u.password === password
  )

  if (!user) {
    throw new Error('Invalid email or password')
  }

  // Remove password before storing
  const { password: _, ...userWithoutPassword } = user
  const userData = {
    ...userWithoutPassword,
    permissions: ROLE_PERMISSIONS[user.role] || [],
  }

  localStorage.setItem('bms-user', JSON.stringify(userData))
  localStorage.setItem('bms-token', 'mock-jwt-token')

  return userData
}

export const logout = () => {
  localStorage.removeItem('bms-user')
  localStorage.removeItem('bms-token')
}

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('bms-user')
  if (!userStr) return null
  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export const getRolePermissions = (role) => {
  return ROLE_PERMISSIONS[role] || []
}

export { ROLES, ROLE_PERMISSIONS }
