import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";

const LandingPage = () => {
  return (

    <>
    <Navbar/>
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Franchise</h1>
      <div className="flex gap-4">
        <Link to="/userlogin" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          User Login
        </Link>
        <Link to="/usersignup" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
          User Signup
        </Link>
        <Link to="/adminlogin" className="bg-red-600 text-white px-6 py-3 rounded hover:bg-red-700">
          Admin Login
        </Link>
      </div>
    </div>
    </>
  );
};

export default LandingPage;
