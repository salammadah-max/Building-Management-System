import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import './Sidebar.css'

const Sidebar = ({ collapsed, onToggle }) => {
  const { t } = useLanguage()
  const location = useLocation()

  const menuItems = [
    { path: '/', icon: '📊', label: 'dashboard' },
    { path: '/units', icon: '🏢', label: 'units' },
    { path: '/residents', icon: '👥', label: 'residents' },
    { path: '/contracts', icon: '📄', label: 'contracts' },
    { path: '/payments', icon: '💳', label: 'payments' },
    { path: '/expenses', icon: '💰', label: 'expenses' },
    { path: '/maintenance', icon: '🔧', label: 'maintenance' },
    { path: '/utilities', icon: '⚡', label: 'utilities' },
    { path: '/notifications', icon: '🔔', label: 'notifications' },
    { path: '/reports', icon: '📈', label: 'reports' },
    { path: '/users', icon: '👤', label: 'users' },
  ]

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!collapsed && <h2>BMS</h2>}
        <button className="sidebar-toggle" onClick={onToggle}>
          {collapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-item ${isActive || location.pathname === item.path ? 'active' : ''}`
            }
            title={collapsed ? t(item.label) : ''}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-label">{t(item.label)}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
