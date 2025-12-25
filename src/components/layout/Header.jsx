import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTheme } from '../../contexts/ThemeContext'
import Button from '../ui/Button'
import './Header.css'

const Header = ({ user, onMenuClick }) => {
  const { logout } = useAuth()
  const { language, toggleLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header-left">
        <button className="header-menu-btn" onClick={onMenuClick}>
          ☰
        </button>
      </div>
      <div className="header-right">
        <button className="header-btn" onClick={toggleLanguage} title="Toggle Language">
          {language === 'en' ? 'العربية' : 'English'}
        </button>
        <button className="header-btn" onClick={toggleTheme} title={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className="header-user">
          <span className="header-user-name">{user?.name || (language === 'ar' ? 'مستخدم' : 'User')}</span>
          <span className="header-user-role">{user?.role || 'N/A'}</span>
        </div>
        <Button onClick={handleLogout} variant="outline" size="sm">
          {t('logout')}
        </Button>
      </div>
    </header>
  )
}

export default Header
