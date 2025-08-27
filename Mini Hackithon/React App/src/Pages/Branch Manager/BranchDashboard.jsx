import React from "react";
import Navbar from "../../Components/Navbar/Navbar";
import { Link } from "react-router-dom";

const BranchDashboard = () => {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Branch Manager Dashboard</h1>
        <div className="grid grid-cols-2 gap-6">
          <Link to="/branchinventory" className="p-4 bg-white rounded-xl shadow hover:bg-gray-100">
            Manage Inventory
          </Link>
          <Link to="/branchemployeesmanagement" className="p-4 bg-white rounded-xl shadow hover:bg-gray-100">
            Manage Employees
          </Link>
          <Link to="/reviews" className="p-4 bg-white rounded-xl shadow hover:bg-gray-100">
            View Reviews
          </Link>
          <Link to="/branchproduct" className="p-4 bg-white rounded-xl shadow hover:bg-gray-100">
            View Products
          </Link>
        </div>
      </div>
    </>
  );
};

export default BranchDashboard;
