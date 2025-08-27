import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";

const AdminDashboard = () => {
  return (
   <>
<Navbar/>
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-2 gap-6">
        <Link to="/branchmanagement" className="p-4 bg-gray-200 rounded-xl shadow hover:bg-gray-300">
          Manage Branches
        </Link>
        <Link to="/productmanagement" className="p-4 bg-gray-200 rounded-xl shadow hover:bg-gray-300">
          Manage Products
        </Link>
        <Link to="/inventorymanagement" className="p-4 bg-gray-200 rounded-xl shadow hover:bg-gray-300">
          Manage Inventory
        </Link>
        <Link to="/employeelist" className="p-4 bg-gray-200 rounded-xl shadow hover:bg-gray-300">
          View Employees
        </Link>
        <Link to="/offers" className="p-4 bg-gray-200 rounded-xl shadow hover:bg-gray-300">
          Offers & Discounts
        </Link>
      </div>
    </div>
   </>
  );
};

export default AdminDashboard;
