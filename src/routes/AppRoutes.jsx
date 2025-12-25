import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Units from '../pages/Units'
import Residents from '../pages/Residents'
import Contracts from '../pages/Contracts'
import Payments from '../pages/Payments'
import Expenses from '../pages/Expenses'
import Maintenance from '../pages/Maintenance'
import Utilities from '../pages/Utilities'
import Notifications from '../pages/Notifications'
import Reports from '../pages/Reports'
import Users from '../pages/Users'

const AppRoutes = () => {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} 
      />
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Dashboard />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/units"
        element={
          isAuthenticated ? (
            <Units />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/residents"
        element={
          isAuthenticated ? (
            <Residents />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/contracts"
        element={
          isAuthenticated ? (
            <Contracts />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/payments"
        element={
          isAuthenticated ? (
            <Payments />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/expenses"
        element={
          isAuthenticated ? (
            <Expenses />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/maintenance"
        element={
          isAuthenticated ? (
            <Maintenance />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/utilities"
        element={
          isAuthenticated ? (
            <Utilities />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/notifications"
        element={
          isAuthenticated ? (
            <Notifications />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/reports"
        element={
          isAuthenticated ? (
            <Reports />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/users"
        element={
          isAuthenticated ? (
            <Users />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
