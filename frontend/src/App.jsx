
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import { AuthProvider } from './context/AuthContext'

import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import AWSAccounts from './pages/AWSAccounts'
import Recommendations from './pages/Recommendations'
import ScanHistory from './pages/ScanHistory'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/login" element={<Login />} />

          <Route path="/aws-accounts" element={<AWSAccounts />} />

          <Route path="/recommendations" element={<Recommendations />} />

          <Route path="/scan-history" element={<ScanHistory />} />

          {/* Redirect unknown URLs to Dashboard */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
