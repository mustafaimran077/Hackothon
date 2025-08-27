import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
  return localStorage.getItem("admin")? <Outlet/> : <Navigate to="/adminlogin"/>

    
  
}

export default ProtectedRoute