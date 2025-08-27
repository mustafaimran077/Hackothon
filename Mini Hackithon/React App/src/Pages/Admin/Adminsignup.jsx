import React, { useState } from "react";

import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import { auth, db } from "../../Config/FirebaseDatabase";

const AdminSignUp = () => {

  let [name, setName] = useState();
  let [email, setEmail] = useState();
  let [password, setPassword] = useState();
  let navigate = useNavigate();

  let userObj = {
    name,
    email
  }


  const SignupHandler = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("Required Fields Are Empty", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",

      });
      return;

    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        let id = userCredential.user.uid
        let addData = await setDoc(doc(db, "admin", id), userObj)
        console.log(addData);
        toast.success("Signup Successfully", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",

        });

        navigate("/adminlogin");
      })
      .catch((error) => {
        console.log(error);

        toast.error(error, {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",

        });

      });
  }
  return (
    
<>
<Navbar/>
    <div className="bg-gray-100 min-h-screen flex flex-col">

      {/* Signup Section */}
      <section className="flex-grow relative  text-white">
        <div className="max-w-7xl mx-auto flex justify-center items-center py-20 px-6">
          <div className="bg-white text-gray-800 rounded-lg shadow-lg p-8 w-full max-w-md">
            <h3 className="text-2xl font-semibold mb-6 text-center">Admin Create Your Account</h3>
            <form onSubmit={SignupHandler} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm font-medium">Full Name</label>
                <input
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium">Email</label>
                <input
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium">Password</label>
                <input onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </form>
            <p className="mt-6 text-sm text-center">
              Already have an account?{" "}
              <Link to="/adminlogin" className="text-blue-600 hover:underline">Login</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        © 2025 MyLMS. All rights reserved.
      </footer>
    </div>
</>
  );
};

export default AdminSignUp;