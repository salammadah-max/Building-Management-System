import React from 'react'
import './FormField.css'

const FormField = ({ label, required, error, children, className = '' }) => {
  return (
    <div className={`form-field ${className}`}>
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="form-required">*</span>}
        </label>
      )}
      {children}
      {error && <span className="form-error">{error}</span>}
    </div>
  )
}

export default FormField
