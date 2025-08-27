import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Navbar/Navbar";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../../Config/FirebaseDatabase";
import { toast } from "react-toastify";

const InventoryManagement = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch products from Firestore
  const fetchProducts = async () => {
    try {
      const productCol = collection(db, "products");
      const productSnapshot = await getDocs(productCol);
      const productList = productSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(productList);
    } catch (err) {
      console.error("Error fetching products:", err);
      toast.error("Failed to fetch products");
    }
  };

  // Update stock in Firestore
  const updateStock = async (id, newStock) => {
    try {
      const productRef = doc(db, "products", id);
      await updateDoc(productRef, { stock: newStock });
      toast.success("Stock updated successfully!");
      fetchProducts();
    } catch (err) {
      console.error("Error updating stock:", err);
      toast.error("Failed to update stock");
    }
  };

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-3xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Inventory Management</h2>
        <ul>
          {products.map((product) => (
            <li
              key={product.id}
              className="flex justify-between border p-3 mb-2 rounded shadow"
            >
              <span>
                {product.name} - Current Stock: {product.stock}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => updateStock(product.id, product.stock + 1)}
                  className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                >
                  +1
                </button>
                <button
                  onClick={() => updateStock(product.id, product.stock - 1)}
                  disabled={product.stock <= 0}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 disabled:opacity-50"
                >
                  -1
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default InventoryManagement;
