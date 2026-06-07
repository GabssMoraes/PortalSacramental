import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SacramentalProvider } from './context/SacramentalContext';
import VisitorDashboard from './pages/Dashboard';
import Login from './pages/Login';
import AdminDashboard from './pages/Adm';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <SacramentalProvider>
      <BrowserRouter>
        <Routes>
          {/* Rota pública para os membros/visitantes */}
          <Route path="/" element={<VisitorDashboard />} />
          
          {/* Rota de Login do Bispado */}
          <Route path="/login" element={<Login />} />
          
          {/* Rota Administrativa Protegida */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </BrowserRouter>
    </SacramentalProvider>
  );
}

export default App;
