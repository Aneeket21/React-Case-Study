import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import NavBar from './components/Navbar';
import GlobalStyle from './styles/GlobalStyles';
import { lightTheme, darkTheme } from './styles/theme';
import { ThemeProvider } from 'styled-components';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import { useState } from 'react';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <>

      <AuthProvider>
        <ThemeProvider theme={theme === 'light' ? lightTheme : darkTheme}>
          <Router>
            <GlobalStyle />

            <NavBar />
            <button
  onClick={toggleTheme}
  style={{
    position: 'fixed',
    right: 16,
    top: 16,
    zIndex: 1000,   
    top: "72px"  
  }}
  aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
>
  {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
</button>
<ErrorBoundary>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </ErrorBoundary>
          </Router>
        </ThemeProvider>
      </AuthProvider>
    </>
  )
}



export default App;
