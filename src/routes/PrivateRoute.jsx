import React from 'react'
import { Navigate } from 'react-router';

export function PrivateRoute({children}) {
    const isAuthenticated = localStorage.getItem("isAdmin") === "true";
  return isAuthenticated? children : <Navigate to="/login" />  
}

