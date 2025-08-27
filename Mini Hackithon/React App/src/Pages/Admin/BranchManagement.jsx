import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../Config/FirebaseDatabase";

const BranchManagement = () => {
  const [branches, setBranches] = useState([]);
  const [newBranch, setNewBranch] = useState("");

  // Fetch branches
  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const branchCol = collection(db, "branches");
      const branchSnapshot = await getDocs(branchCol);
      const branchList = branchSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBranches(branchList);
    } catch (err) {
      console.error("Error fetching branches:", err);
    }
  };

  // Add branch
  const handleAdd = async () => {
    if (!newBranch.trim()) return alert("Enter branch name");
    try {
      await addDoc(collection(db, "branches"), {
        name: newBranch,
        inventory: {}
      });
      setNewBranch("");
      fetchBranches();
    } catch (err) {
      console.error("Error adding branch:", err);
    }
  };

  // Delete branch
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this branch?")) return;
    try {
      await deleteDoc(doc(db, "branches", id));
      fetchBranches();
    } catch (err) {
      console.error("Error deleting branch:", err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">🏢 Branch Management</h2>

        {/* Add Branch */}
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Branch Name"
            value={newBranch}
            onChange={(e) => setNewBranch(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={handleAdd}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Add Branch
          </button>
        </div>

        {/* Branch List */}
        <ul className="space-y-2">
          {branches.map((branch) => (
            <li
              key={branch.id}
              className="flex justify-between items-center border p-3 rounded shadow"
            >
              <div>
                <p className="font-semibold">{branch.name}</p>
                {branch.inventory && Object.keys(branch.inventory).length > 0 && (
                  <p className="text-sm text-gray-600">
                    Inventory: {Object.keys(branch.inventory).length} items
                  </p>
                )}
              </div>
              <button
                onClick={() => handleDelete(branch.id)}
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

export default BranchManagement;
