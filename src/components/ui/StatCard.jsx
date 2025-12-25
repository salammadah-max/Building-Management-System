import React from 'react'
import './StatCard.css'

const StatCard = ({ title, value, change, changeType, icon, className = '' }) => {
  const classes = `stat-card ${className}`.trim()

  return (
    <div className={classes}>
      {icon && <div className="stat-card-icon">{icon}</div>}
      <div className="stat-card-content">
        <div className="stat-card-label">{title}</div>
        <div className="stat-card-value">{value}</div>
        {change && (
          <div className={`stat-card-change ${changeType || 'positive'}`}>
            {changeType === 'positive' ? '↑' : '↓'} {change}
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard
