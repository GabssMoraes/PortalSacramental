import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { SacramentalContext } from '../context/SacramentalContext';

const ProtectedRoute = ({ children }) => {
  const { eAdmin } = useContext(SacramentalContext);

  if (!eAdmin) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
