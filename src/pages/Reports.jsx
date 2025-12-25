import React, { useState } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import './PageStyles.css'

const Reports = () => {
  const { t } = useLanguage()

  const reportTypes = [
    { id: 1, name: t('financialReport'), description: t('monthlyRevenueAndExpenses') },
    { id: 2, name: t('unitsReport'), description: t('occupancyAndUnitStatus') },
    { id: 3, name: t('residentsReport'), description: t('residentAndTenantInfo') },
    { id: 4, name: t('contractsReport'), description: t('activeAndExpiredContracts') },
    { id: 5, name: t('maintenanceReport'), description: t('maintenanceRequestsAndCompletion') },
    { id: 6, name: t('paymentsReport'), description: t('paymentHistoryAndPending') },
  ]

  const handleExport = (reportType, format) => {
    // In production, this would call an API to generate and download the report
    console.log(`Exporting ${reportType} as ${format}`)
    const formatText = format === 'PDF' ? 'PDF' : 'Excel'
    alert(`${t('export')} ${reportType} ${formatText === 'PDF' ? 'PDF' : 'Excel'}... (Mock implementation)`)
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1>{t('reports')}</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
        {reportTypes.map((report) => (
          <Card key={report.id} title={report.name}>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-md)' }}>
              {report.description}
            </p>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
              <Button size="sm" onClick={() => handleExport(report.name, 'PDF')}>
                {t('exportPDF')}
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleExport(report.name, 'Excel')}>
                {t('exportExcel')}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Reports
