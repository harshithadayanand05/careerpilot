import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './layouts/ProtectedRoute.jsx'
import Landing from './pages/Landing.jsx'
import Login from './pages/Login.jsx'
import DashboardLayout from './layouts/DashboardLayout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'
import PlacementHub from './pages/PlacementHub.jsx'
import GovtJobHub from './pages/GovtJobHub.jsx'
import Learning from './pages/Learning.jsx'
import Assistant from './pages/Assistant.jsx'
import Planner from './pages/Planner.jsx'
import MockTests from './pages/MockTests.jsx'
import Opportunities from './pages/Opportunities.jsx'
import Settings from './pages/Settings.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="placements" element={<PlacementHub />} />
            <Route path="govt-jobs" element={<GovtJobHub />} />
            <Route path="learning" element={<Learning />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="planner" element={<Planner />} />
            <Route path="mock-tests" element={<MockTests />} />
            <Route path="opportunities" element={<Opportunities />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)