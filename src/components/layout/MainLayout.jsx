import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import { useAuth } from '../../contexts/AuthContext'

const MainLayout = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { user, isAuthenticated } = useAuth()

  // If not authenticated, don't show sidebar and header (login page will be shown)
  if (!isAuthenticated) {
    return <>{children}</>
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Header user={user} onMenuClick={() => setSidebarCollapsed(!sidebarCollapsed)} />
        <main style={{ flex: 1, overflow: 'auto', padding: 'var(--spacing-xl)' }}>
          {children}
        </main>
      </div>
    </div>
  )
}

export default MainLayout
