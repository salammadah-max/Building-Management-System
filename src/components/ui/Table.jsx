import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import './Table.css'

const Table = ({ columns, data, onRowClick, className = '' }) => {
  const { t } = useLanguage()
  const classes = `table ${className}`.trim()

  return (
    <div style={{ overflowX: 'auto' }}>
      <table className={classes}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={col.style || {}}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                {t('noData')}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={row.id || rowIndex}
                onClick={() => onRowClick && onRowClick(row)}
                style={{ cursor: onRowClick ? 'pointer' : 'default' }}
              >
                {columns.map((col) => (
                  <td key={col.key} style={col.style || {}}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table
