import React from 'react'
import './Card.css'

const Card = ({ children, className = '', title, ...props }) => {
  const classes = `card ${className}`.trim()

  return (
    <div className={classes} {...props}>
      {title && (
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
        </div>
      )}
      <div className="card-body">{children}</div>
    </div>
  )
}

export default Card
