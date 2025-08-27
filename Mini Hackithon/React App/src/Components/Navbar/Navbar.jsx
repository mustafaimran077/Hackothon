import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react"; // Icons

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setDropdown(dropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold tracking-wide">
            Franchise System
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {/* Customer */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("customer")}
                className="flex items-center hover:bg-blue-700 px-4 py-2 rounded transition"
              >
                Customer <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              {dropdown === "customer" && (
                <div className="absolute left-0 mt-2 bg-white text-black rounded-lg shadow-lg w-56 overflow-hidden">
                  <Link to="/userlogin" className="block px-4 py-2 hover:bg-gray-200">
                    Login
                  </Link>
                   <Link to="/usersignup" className="block px-4 py-2 hover:bg-gray-200">
                    Signup
                  </Link>
                  <Link to="/userproducts" className="block px-4 py-2 hover:bg-gray-200">
                    Product Listing
                  </Link>
                  <Link to="/userorder" className="block px-4 py-2 hover:bg-gray-200">
                    Order Placement
                  </Link>
                  <Link to="/userreviews" className="block px-4 py-2 hover:bg-gray-200">
                    Reviews
                  </Link>
                </div>
              )}
            </div>

            {/* Branch */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("branch")}
                className="flex items-center hover:bg-blue-700 px-4 py-2 rounded transition"
              >
                Branch <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              {dropdown === "branch" && (
                <div className="absolute left-0 mt-2 bg-white text-black rounded-lg shadow-lg w-64 overflow-hidden">
                  <Link to="/branchlogin" className="block px-4 py-2 hover:bg-gray-200">
                    Login
                  </Link>
                  <Link to="/branchinventory" className="block px-4 py-2 hover:bg-gray-200">
                    Inventory
                  </Link>
                  <Link to="/branchproduct" className="block px-4 py-2 hover:bg-gray-200">
                    Branch Product
                  </Link>
                  <Link to="/branchemployeemanagement" className="block px-4 py-2 hover:bg-gray-200">
                    Employees
                  </Link>
                </div>
              )}
            </div>

            {/* Admin */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown("admin")}
                className="flex items-center hover:bg-blue-700 px-4 py-2 rounded transition"
              >
                Admin <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              {dropdown === "admin" && (
                <div className="absolute left-0 mt-2 bg-white text-black rounded-lg shadow-lg w-64 overflow-hidden">
                           <Link to="/adminlogin" className="block px-4 py-2 hover:bg-gray-200">
                    Login
                  </Link>
                  <Link to="/adminlogin" className="block px-4 py-2 hover:bg-gray-200">
                    Login
                  </Link>
                  <Link to="/adminlogout" className="block px-4 py-2 hover:bg-gray-200">
                   Logout
                  </Link>
                  <Link to="/admindashboard" className="block px-4 py-2 hover:bg-gray-200">
                    Dashboard
                  </Link>
                  <Link to="/branchmanagement" className="block px-4 py-2 hover:bg-gray-200">
                    Branch Management
                  </Link>
                  <Link to="/productmanagement" className="block px-4 py-2 hover:bg-gray-200">
                    Product Management
                  </Link>
                  <Link to="/inventorymanagement" className="block px-4 py-2 hover:bg-gray-200">
                    Inventory Management
                  </Link>
                  <Link to="/employeelist" className="block px-4 py-2 hover:bg-gray-200">
                    Employee List
                  </Link>
                  <Link to="/offers" className="block px-4 py-2 hover:bg-gray-200">
                    Offers & Discounts
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded hover:bg-blue-700 transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-700 px-4 pb-4 space-y-2">
          {["customer", "branch", "admin"].map((menu) => (
            <div key={menu}>
              <button
                onClick={() => toggleDropdown(menu)}
                className="w-full flex justify-between items-center py-2 hover:bg-blue-800 rounded"
              >
                {menu.charAt(0).toUpperCase() + menu.slice(1)} <ChevronDown className="w-4 h-4" />
              </button>
              {dropdown === menu && (
                <div className="pl-4 space-y-1">
                  {menu === "customer" && (
                    <>
                      <Link to="/login" className="block py-2">Login/Signup</Link>
                      <Link to="/products" className="block py-2">Product Listing</Link>
                      <Link to="/order" className="block py-2">Order Placement</Link>
                      <Link to="/reviews" className="block py-2">Reviews</Link>
                    </>
                  )}
                  {menu === "branch" && (
                    <>
                      <Link to="/branch/login" className="block py-2">Login</Link>
                      <Link to="/branch/inventory" className="block py-2">Inventory</Link>
                      <Link to="/branch/orders" className="block py-2">Orders</Link>
                      <Link to="/branch/employees" className="block py-2">Employees</Link>
                    </>
                  )}
                  {menu === "admin" && (
                    <>
                      <Link to="/admin/login" className="block py-2">Login</Link>
                      <Link to="/admin/dashboard" className="block py-2">Dashboard</Link>
                      <Link to="/branchmanagement" className="block py-2">Branch Management</Link>
                      <Link to="/productmanagement" className="block py-2">Product Management</Link>
                      <Link to="/inventorymanagement" className="block py-2">Inventory Management</Link>
                      <Link to="/employeelist" className="block py-2">Employee List</Link>
                      <Link to="/offers" className="block py-2">Offers & Discounts</Link>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
