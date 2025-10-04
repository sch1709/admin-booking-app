import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './src/components/Login';
import Dashboard from './src/components/Dashboard';
import ProtectedRoute from './src/components/ProtectedRoute';
import { isAuthenticated } from './src/helpers/auth';

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      setIsAuth(isAuthenticated());
      setLoading(false);
    };
    
    checkAuth();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={isAuth ? <Navigate to="/dashboard" /> : <Login setIsAuth={setIsAuth} />} 
          />
          <Route 
            path="/dashboard/*" 
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
