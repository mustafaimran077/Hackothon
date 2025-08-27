import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../Components/Navbar/Navbar";

const EmployeeList = () => {
  const [branches, setBranches] = useState([]);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const branchRes = await axios.get("http://localhost:5000/branches");
        const empRes = await axios.get("http://localhost:5000/employees");
        setBranches(branchRes.data);
        setEmployees(empRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    fetchData();
  }, []);

  return (
   <>
   <Navbar/>
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">👥 Employees Across Branches</h1>

      {branches.map((branch) => {
        const branchEmployees = employees.filter(emp => emp.branchId === Number(branch.id));
        return (
          <div key={branch.id} className="mb-6 bg-white shadow rounded-xl p-4">
            <h2 className="text-xl font-semibold mb-3">{branch.name}</h2>
            {branchEmployees.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {branchEmployees.map(emp => (
                  <div key={emp.id} className="bg-gray-50 p-3 rounded-lg shadow flex flex-col">
                    <p className="font-medium text-lg">{emp.name}</p>
                    <p className="text-gray-600">{emp.designation}</p>
                    <p className="text-sm text-gray-400 mt-1">Branch: {branch.name}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No employees in this branch.</p>
            )}
          </div>
        );
      })}
    </div>
   </>
  );
};

export default EmployeeList;
