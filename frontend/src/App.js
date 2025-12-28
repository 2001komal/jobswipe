import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Import Components
import Login from './components/Login/Login'; 
import JobVibesLanding from './components/JobVibesLanding/JobVibesLanding';
import Aboutpage from './components/Aboutpage/Aboutpage'; 
import WelcomeSection from './components/WelcomeSection/WelcomeSection';
import CandidateDashboard from './components/CandidateDashboard/CandidateDashboard';
import AdminPanel from './components/AdminPanel/AdminPanel';
import EmployerDashboard from './components/EmployerDashboard/EmployerDashboard';
import JobsPage from './components/JobsPage/JobsPage';
import ProfessionalProfilePage from './components/ProfessionalProfilePage/ProfessionalProfilePage';


// APIs added for landing, about, blogs, jobs

// ✅ Role-based Protected Route Component
const ProtectedRoute = ({ element, allowedRoles }) => {
  const userRole = localStorage.getItem('userRole');
  if (!userRole) {
    return <Navigate to="/" replace />;
  }
  if (allowedRoles && !allowedRoles.includes(userRole.toLowerCase())) {
    alert('Access Denied');
    return <Navigate to="/" replace />;
  }
  return element;
};

// ✅ Global Theme
const theme = createTheme({
  palette: {
    primary: { main: '#4CAF50' }, // JobVibes Green
    mode: 'dark',
    background: {
      default: '#000000',
      paper: '#1a1a1a',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b3b3b3',
    },
  },
  typography: {
    fontFamily: 'Inter, Arial, sans-serif',
    h2: { fontWeight: 700 },
    h4: { fontWeight: 700 },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* --- Authentication & Public Pages --- */}
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<JobVibesLanding />} />
          <Route path="/about" element={<Aboutpage />} />
          <Route path="/blogs" element={<WelcomeSection />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/profile" element={<ProfessionalProfilePage />} />


          {/* --- Protected Role-based Routes --- */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute
                element={<CandidateDashboard />}
                allowedRoles={['admin', 'user']}
              />
            }
          />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute
                element={<AdminPanel />}
                allowedRoles={['admin']}
              />
            }
          />

          <Route
            path="/employer/dashboard"
            element={
              <ProtectedRoute
                element={<EmployerDashboard />}
                allowedRoles={['admin']}
              />
            }
          />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
