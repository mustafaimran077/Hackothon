import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { toast } from 'react-toastify';

import { auth, db } from '../../Config/FirebaseDatabase';
import Navbar from '../../Components/Navbar/Navbar';

const AdminLogin = () => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let navigate = useNavigate();

  const LoginHandler = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Required Fields Are Empty", { position: "bottom-center" });
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        let id = userCredential.user.uid;
        localStorage.setItem("admin", id);

        let userRef = doc(db, "admin", id);
        let getData = await getDoc(userRef);

        // Agar user data exist nahi karta
        if (!getData.exists()) {
          toast.error("User not found! Please signup first.", {
            position: "bottom-center",
            
          }); 
          // logout kardo taki wo login state me na rahe
          localStorage.removeItem("admin");
          return;
        }
        


        // Agar data hai to save kardo
        localStorage.setItem("admin", JSON.stringify(getData.data()));

        toast.success("Login Successfully", { position: "bottom-center" });
        navigate("/");
      })
      .catch((error) => {
        console.log(error.message);

        // Firebase se error message nikalo
        toast.error("Please Signup First", {
          position: "bottom-center",
        });
                setEmail('');
        setPassword("")
      } 
    );
  };

  return (
    <>
      <Navbar />
      <div className="bg-gray-100 min-h-screen flex flex-col">
        {/* Hero Section */}
        <section className="flex-grow relative  text-white">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center py-20 px-6">

            {/* Hero Text */}
            

            {/* Login Form */}
            <div className="bg-white text-gray-800 rounded-lg shadow-lg p-8 w-full max-w-md mx-auto">
              <h3 className="text-2xl font-semibold mb-6 text-center">Login to Your Account</h3>
              <form className="space-y-4" onSubmit={LoginHandler}>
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
                  <input
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-between items-center text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span>Remember me</span>
                  </label>
                  <a href="#" className="text-blue-600 hover:underline">Forgot password?</a>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Login
                </button>
              </form>
              <p className="mt-6 text-sm text-center">
                Don’t have an account?{" "}
                <Link to="/adminsignup" className="text-blue-600 hover:underline">Sign up</Link>
              </p>
            </div>

          </div>
        </section>

       
      </div>
    </>
  )
}

export default AdminLogin;