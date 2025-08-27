import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import axios from "axios";

const InventoryPage = () => {
  const [branches, setBranches] = useState([]);
  const [selectedBranch, setSelectedBranch] = useState(null);

  useEffect(() => {
    fetchBranches();
  }, []);

  const fetchBranches = async () => {
    try {
      const res = await axios.get("http://localhost:5000/branches");
      setBranches(res.data);
      if (res.data.length > 0) setSelectedBranch(res.data[0]);
    } catch (err) {
      console.error("Error fetching branches:", err);
    }
  };

  const updateStock = async (item, change) => {
    if (!selectedBranch) return;
    const updatedInventory = {
      ...selectedBranch.inventory,
      [item]: Math.max((selectedBranch.inventory[item] || 0) + change, 0),
    };
    try {
      await axios.put(`http://localhost:5000/branches/${selectedBranch.id}`, {
        ...selectedBranch,
        inventory: updatedInventory,
      });
      setSelectedBranch({ ...selectedBranch, inventory: updatedInventory });
    } catch (err) {
      console.error("Error updating inventory:", err);
    }
  };

  return (
    <>
    <Navbar />
    <div className="p-6 max-w-3xl mx-auto">
      
      <h1 className="text-2xl font-bold mb-4">Inventory Management</h1>

      {/* Branch Selector */}
      <select
        className="border p-2 rounded mb-4"
        value={selectedBranch?.id || ""}
        onChange={(e) =>
          setSelectedBranch(branches.find(b => b.id === Number(e.target.value)))
        }
      >
        {branches.map(branch => (
          <option key={branch.id} value={branch.id}>{branch.name}</option>
        ))}
      </select>

      {/* Inventory */}
      {selectedBranch && (
        <ul>
          {Object.entries(selectedBranch.inventory).map(([item, stock]) => (
            <li
              key={item}
              className="flex justify-between border p-2 mb-2 rounded shadow"
            >
              <span>{item} - Stock: {stock}</span>
              <div>
                <button
                  onClick={() => updateStock(item, 1)}
                  className="bg-blue-600 text-white px-3 py-1 rounded mr-2"
                >
                  +1
                </button>
                <button
                  onClick={() => updateStock(item, -1)}
                  disabled={stock <= 0}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  -1
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
    </>
  );
};

export default InventoryPage;
