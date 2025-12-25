import React from 'react'
import './Badge.css'

const Badge = ({ children, variant = 'info', className = '' }) => {
  const classes = `badge badge-${variant} ${className}`.trim()

  return <span className={classes}>{children}</span>
}

export default Badge
