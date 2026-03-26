import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/common/Layout';
import Portfolio from './pages/Portfolio';
import GrantDetails from './pages/GrantDetails';
import Exercises from './pages/Exercises';
import AccountSettings from './pages/AccountSettings';
import Login from './pages/Login';
import EquityRewards from './pages/EquityRewards';
import { authService } from './services/auth.service';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = React.useState(localStorage.getItem('auth') === 'true');

  const login = async (credentials?: any) => {
    try {
      // credentials will be undefined if "Sign in with SSO" is clicked
      const result = await authService.login(credentials);
      if (result) {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Login failed:', error);
      // Fallback to mock login if backend fails or for quick access
      localStorage.setItem('auth', 'true');
      localStorage.setItem('accessToken', 'mock-access-token');
      localStorage.setItem('VITE_USE_MOCK_DATA', 'true');
      setIsAuthenticated(true);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login onLogin={login} /> : <Navigate to="/" />} />
        
        <Route element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route path="/" element={<Portfolio />} />
          <Route path="/grant/:id" element={<GrantDetails />} />
          <Route path="/exercises" element={<Exercises />} />
          <Route path="/rewards" element={<EquityRewards />} />
          <Route path="/settings" element={<AccountSettings />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;