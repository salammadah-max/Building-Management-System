import React, { createContext, useState, useContext, useEffect } from 'react'

const LanguageContext = createContext(null)

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}

const translations = {
  en: {
    // Common
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    add: 'Add',
    edit: 'Edit',
    delete: 'Delete',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    actions: 'Actions',
    loading: 'Loading...',
    noData: 'No data available',
    logout: 'Logout',
    
    // Navigation
    dashboard: 'Dashboard',
    units: 'Units',
    residents: 'Residents',
    contracts: 'Contracts',
    payments: 'Payments',
    expenses: 'Expenses',
    maintenance: 'Maintenance',
    utilities: 'Utilities',
    notifications: 'Notifications',
    reports: 'Reports',
    users: 'Users',
    settings: 'Settings',
    
    // Dashboard
    totalUnits: 'Total Units',
    totalResidents: 'Total Residents',
    monthlyRevenue: 'Monthly Revenue',
    pendingPayments: 'Pending Payments',
    activeMaintenance: 'Active Maintenance',
    upcomingContracts: 'Upcoming Contracts',
  },
  ar: {
    // Common
    search: 'بحث',
    filter: 'فلتر',
    export: 'تصدير',
    add: 'إضافة',
    edit: 'تعديل',
    delete: 'حذف',
    save: 'حفظ',
    cancel: 'إلغاء',
    close: 'إغلاق',
    actions: 'الإجراءات',
    loading: 'جاري التحميل...',
    noData: 'لا توجد بيانات',
    logout: 'تسجيل الخروج',
    
    // Navigation
    dashboard: 'لوحة التحكم',
    units: 'الوحدات',
    residents: 'السكان',
    contracts: 'العقود',
    payments: 'المدفوعات',
    expenses: 'المصروفات',
    maintenance: 'الصيانة',
    utilities: 'المرافق',
    notifications: 'الإشعارات',
    reports: 'التقارير',
    users: 'المستخدمون',
    settings: 'الإعدادات',
    
    // Dashboard
    totalUnits: 'إجمالي الوحدات',
    totalResidents: 'إجمالي السكان',
    monthlyRevenue: 'الإيرادات الشهرية',
    pendingPayments: 'المدفوعات المعلقة',
    activeMaintenance: 'الصيانة النشطة',
    upcomingContracts: 'العقود القادمة',
    
    // Tables
    unitNumber: 'رقم الوحدة',
    floor: 'الطابق',
    type: 'النوع',
    area: 'المساحة (قدم مربع)',
    status: 'الحالة',
    monthlyRent: 'الإيجار الشهري',
    owner: 'المالك',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    contractNumber: 'رقم العقد',
    residentName: 'اسم السكان',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    paymentNumber: 'رقم الدفعة',
    amount: 'المبلغ',
    dueDate: 'تاريخ الاستحقاق',
    paidDate: 'تاريخ الدفع',
    expenseNumber: 'رقم المصروف',
    category: 'الفئة',
    description: 'الوصف',
    date: 'التاريخ',
    vendor: 'المورد',
    requestNumber: 'رقم الطلب',
    priority: 'الأولوية',
    requestedDate: 'تاريخ الطلب',
    utilityNumber: 'رقم المرافق',
    reading: 'القراءة',
    consumption: 'الاستهلاك',
    billingDate: 'تاريخ الفاتورة',
    title: 'العنوان',
    message: 'الرسالة',
    role: 'الدور',
    
    // Status values
    occupied: 'مشغولة',
    vacant: 'شاغرة',
    under_maintenance: 'قيد الصيانة',
    active: 'نشط',
    pending: 'قيد الانتظار',
    expired: 'منتهي',
    completed: 'مكتمل',
    failed: 'فاشل',
    refunded: 'مسترد',
    in_progress: 'قيد التنفيذ',
    cancelled: 'ملغي',
    paid: 'مدفوع',
    
    // Types
    apartment: 'شقة',
    office: 'مكتب',
    shop: 'محل',
    owner: 'مالك',
    tenant: 'مستأجر',
    plumbing: 'سباكة',
    electrical: 'كهرباء',
    hvac: 'تكييف',
    cleaning: 'تنظيف',
    other: 'أخرى',
    electricity: 'كهرباء',
    water: 'ماء',
    gas: 'غاز',
    internet: 'إنترنت',
    trash: 'نفايات',
    maintenance: 'صيانة',
    utilities: 'مرافق',
    insurance: 'تأمين',
    staff: 'موظفين',
    supplies: 'مستلزمات',
    
    // Priorities
    low: 'منخفض',
    medium: 'متوسط',
    high: 'عالي',
    urgent: 'عاجل',
    
    // Common phrases
    allStatuses: 'جميع الحالات',
    allTypes: 'جميع الأنواع',
    allCategories: 'جميع الفئات',
    allPriorities: 'جميع الأولويات',
    recentPayments: 'المدفوعات الأخيرة',
    recentMaintenance: 'طلبات الصيانة الأخيرة',
    noPendingPayments: 'لا توجد مدفوعات معلقة',
    noPendingMaintenance: 'لا توجد طلبات صيانة معلقة',
    editUnit: 'تعديل وحدة',
    addUnit: 'إضافة وحدة',
    editResident: 'تعديل ساكن',
    addResident: 'إضافة ساكن',
    editContract: 'تعديل عقد',
    addContract: 'إضافة عقد',
    viewPayment: 'عرض دفعة',
    addPayment: 'إضافة دفعة',
    editExpense: 'تعديل مصروف',
    addExpense: 'إضافة مصروف',
    viewMaintenanceRequest: 'عرض طلب صيانة',
    addMaintenanceRequest: 'إضافة طلب صيانة',
    viewUtility: 'عرض مرافق',
    addUtility: 'إضافة مرافق',
    createNotification: 'إنشاء إشعار',
    markAsRead: 'تعليم كمقروء',
    financialReport: 'تقرير مالي',
    unitsReport: 'تقرير الوحدات',
    residentsReport: 'تقرير السكان',
    contractsReport: 'تقرير العقود',
    maintenanceReport: 'تقرير الصيانة',
    paymentsReport: 'تقرير المدفوعات',
    exportPDF: 'تصدير PDF',
    exportExcel: 'تصدير Excel',
    monthlyRevenueAndExpenses: 'ملخص الإيرادات والمصروفات الشهرية',
    occupancyAndUnitStatus: 'نظرة عامة على الإشغال وحالة الوحدات',
    residentAndTenantInfo: 'معلومات السكان والمستأجرين',
    activeAndExpiredContracts: 'العقود النشطة والمنتهية',
    maintenanceRequestsAndCompletion: 'طلبات الصيانة وحالة الإنجاز',
    paymentHistoryAndPending: 'سجل المدفوعات والمدفوعات المعلقة',
    moveInDate: 'تاريخ الانتقال',
    occupancyAndUnitStatus: 'نظرة عامة على الإشغال وحالة الوحدات',
    residentAndTenantInfo: 'معلومات السكان والمستأجرين',
    activeAndExpiredContracts: 'العقود النشطة والمنتهية',
    maintenanceRequestsAndCompletion: 'طلبات الصيانة وحالة الإنجاز',
    previousReading: 'القراءة السابقة',
  },
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('bms-language')
    return saved || 'ar' // Arabic as default
  })

  useEffect(() => {
    localStorage.setItem('bms-language', language)
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr')
    document.documentElement.setAttribute('lang', language)
  }, [language])

  const t = (key) => {
    return translations[language]?.[key] || key
  }

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'))
  }

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t,
  }

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
