# Building Management System (BMS)

A comprehensive Building Management System web platform built with React + Vite.

## Features

- 🏢 **Units Management**: Manage apartments, offices, and shops
- 👥 **Residents & Tenants**: Complete resident and tenant management
- 📄 **Contracts & Payments**: Contract management and payment tracking
- 💰 **Expenses & Accounting**: Financial management and expense tracking
- 🔧 **Maintenance Requests**: Maintenance request tracking and management
- ⚡ **Utilities & Services**: Utility billing and service management
- 🔔 **Notifications & Announcements**: Communication system
- 📈 **Reports**: Generate PDF and Excel reports
- 👤 **User & Role Management**: Multi-role access control
- 🌐 **RTL & LTR Support**: Full Arabic and English language support
- 🎨 **Theme System**: Centralized theme with CSS variables

## Tech Stack

- React 18
- Vite
- React Router DOM
- Context API (State Management)
- CSS Variables (Theme System)

## User Roles

- Super Admin
- Building Manager
- Accountant
- Maintenance
- Security
- Resident

## Installation

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

## Demo Login

The system auto-logs in with admin credentials for demo purposes:

- Email: `admin@bms.com`
- Password: `admin123`

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── layout/         # Layout components (Sidebar, Header)
│   └── ui/             # UI components (Button, Table, Card, etc.)
├── contexts/           # Context API providers
├── pages/              # Page components
├── routes/             # Route definitions
├── services/           # API services (Mock API)
├── styles/             # Global styles and theme
└── utils/              # Utility functions
```

## Theme Customization

All styling is controlled through CSS variables in `src/styles/theme.css`. Change colors, fonts, and spacing values there to update the entire platform.

## Mock API

The system uses a mock API service (`src/services/mockApi.js`) with sample data. In production, replace with actual API endpoints.

## License

© 2024 Building Management System