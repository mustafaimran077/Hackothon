import React from 'react'
import Home from './Screens/Home'
import { Route, Routes } from 'react-router-dom'

import { ToastContainer } from "react-toastify";


import InventoryManagement from './Pages/Admin/InventoryManagement';

import ProductManagement from './Pages/Admin/ProductManagement';
import AdminLogin from './Pages/Admin/Adminlogin';
import AdminSignUp from './Pages/Admin/Adminsignup';
import AdminDashboard from './Pages/Admin/AdminDashboard';
import Employeelist from './Pages/Admin/Employeelist';
import Offers from './Pages/Admin/Offers';
import BranchDashboard from './Pages/Branch Manager/BranchDashboard';
import BranchInventory from './Pages/Branch Manager/BranchInventory';
import BranchProduct from './Pages/Branch Manager/BranchProduct';
import BranchEmployeeManagement from './Pages/Branch Manager/BranchEmployeeManagement';
import PublicRoute from './Routes/PublicRoute';
import ProtectedRoute from './Routes/ProtectedRoute';
import BranchManagement from './Pages/Admin/BranchManagement';
import UserLogin from './Pages/User/Userlogin';
import UserSignUp from './Pages/User/UserSiignup';
import AdminLogout from './Pages/Admin/Logout';


const App = () => {
  return (
    <>
  

    <Routes>

       <Route path='/branchdashboard' element={<BranchDashboard />} />
          <Route path='/branchinventory' element={<BranchInventory />} />
          <Route path='/branchproduct' element={<BranchProduct />} />
        
          <Route path='/userlogin' element={<UserLogin />} />
          <Route path='/usersignup' element={<UserSignUp />} />



          <Route path='/' element={<Home />} />
      
        

         <Route element={<ProtectedRoute/>}>
            <Route path='/admindashboard' element={<AdminDashboard/>} />
              <Route path='/branchmanagement' element={<BranchManagement />} />
          <Route path='/inventorymanagement' element={<InventoryManagement />} />
          <Route path='/adminlogout' element={<AdminLogout/>} />
         
          <Route path='/productmanagement' element={<ProductManagement />} />
          <Route path='/employeelist' element={<Employeelist />} />
          <Route path='/offers' element={<Offers />} />
       
         
         </Route>

         <Route element={<PublicRoute />}>

          <Route path='/adminlogin' element={<AdminLogin />} />
          <Route path='/adminsignup' element={<AdminSignUp />} />

        </Route>
      
          
       
   





          
          

        


    </Routes>

     <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"

      />

    </>
  )
}

export default App