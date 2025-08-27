


import React from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../../Config/FirebaseDatabase";
import { updateDoc, doc, serverTimestamp } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { toast } from "react-toastify";

const AdminLogout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Get current user ID
      const user = auth.currentUser;
      if (user) {
        const adminRef = doc(db, "user", user.uid);

        // Update lastLogout timestamp in Firestore
        await updateDoc(adminRef, {
          lastLogout: serverTimestamp(),
        });
      }

      // Firebase sign out
      await signOut(auth);

      // Clear localStorage
      localStorage.removeItem("admin");
      localStorage.removeItem("adminData");

      toast.success("Logged out successfully!", { position: "bottom-center" });

      // Redirect to admin login
      navigate("/adminsignup");
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Failed to logout!", { position: "bottom-center" });
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
    >
      Logout
    </button>
  );
};

export default AdminLogout;
