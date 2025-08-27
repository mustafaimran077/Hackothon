import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PublicRoute = () => {
  return !localStorage.getItem("admin")? <Outlet/> : <Navigate to="/admindashboard"/>
    
  
}

export default PublicRoute