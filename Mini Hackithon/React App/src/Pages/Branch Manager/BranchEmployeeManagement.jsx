import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import axios from "axios";

const BranchEmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [branches, setBranches] = useState([]);
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    designation: "",
    branchId: ""
  });

  // Fetch employees and branches
  useEffect(() => {
    fetchEmployees();
    fetchBranches();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:5000/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  const fetchBranches = async () => {
    try {
      const res = await axios.get("http://localhost:5000/branches");
      setBranches(res.data);
    } catch (err) {
      console.error("Error fetching branches:", err);
    }
  };

  // Add employee
  const handleAdd = async () => {
    if (!newEmployee.name || !newEmployee.designation || !newEmployee.branchId) {
      return alert("Please fill all fields");
    }
    try {
      await axios.post("http://localhost:5001/employees", {
        id: Date.now(),
        ...newEmployee
      });
      setNewEmployee({ name: "", designation: "", branchId: "" });
      fetchEmployees();
    } catch (err) {
      console.error("Error adding employee:", err);
    }
  };

  // Delete employee
const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this employee?")) {
    return; // exit if user cancels
  }
  try {
    await axios.delete(`http://localhost:5000/employees/${id}`);
    fetchEmployees(); // refresh list
  } catch (err) {
    console.error("Error deleting employee:", err);
  }
};


  

  return (
    <>
    <Navbar/>
    <div className="p-6 max-w-3xl mx-auto">
  
      <h1 className="text-2xl font-bold mb-6">👨‍💼 Employee Management</h1>

      {/* Add Employee Form */}
      <div className="bg-white shadow p-4 rounded mb-6">
        <h2 className="font-semibold mb-3">Add New Employee</h2>
        <div className="flex flex-col md:flex-row gap-2">
          <input
            type="text"
            placeholder="Name"
            value={newEmployee.name}
            onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
            className="border p-2 rounded w-full md:w-1/3"
          />
          <input
            type="text"
            placeholder="Designation"
            value={newEmployee.designation}
            onChange={(e) => setNewEmployee({ ...newEmployee, designation: e.target.value })}
            className="border p-2 rounded w-full md:w-1/3"
          />
         
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </div>

      {/* Employee List */}
      <ul className="space-y-2">
        {employees.map(emp => (
          <li
            key={emp.id}
            className="flex justify-between items-center border p-3 rounded shadow"
          >
            <div>
              <p className="font-semibold">{emp.name}</p>
          
            </div>
            <button
              onClick={() => handleDelete(emp.id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
    </>
  );
};

export default BranchEmployeeManagement;
