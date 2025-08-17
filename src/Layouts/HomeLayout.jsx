import React, { useState, useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import rs from "react-scroll"
import { Dropdown } from "./User/DropDown";
import { useAppContext } from "../api/AppContext";
import Footer from "../Components/Home/Footer";
import logo from "../assets/PUMPSHOT-LOGO-FINAL.png";
import About from "../Components/Home/About";

export default function HomeLayout() {
  const [Auth, setAuth] = useState(null);
  const { isOpen, setIsOpen, Token, Render, setCurrentUser, CurrentUser } = useAppContext();

  const myAxios = axiosClient();
  
  const checkForToken = async () => {
    try {
      const { data } = await myAxios.get('/Auth');
      if (Object.keys(data.user[0]).includes('height')) {
        setCurrentUser({ auth: true, data, role: "coach" });
      } else if (data.user[0].isAdmin) {
        setCurrentUser({ auth: true, data, role: "admin" });
      } else {
        setCurrentUser({ auth: true, data, role: "user" });
      }
    } catch (error) {
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    checkForToken();
  }, []);

  return (
    <div>
      <header className="shadow-sm shadow-gray-400 h-24 flex justify-center items-center font-semibold space-x-20">
        <div className="flex items-center space-x-3">
          <img className="w-16 h-16" src={logo} alt="PumpShot Logo" />
        </div>
        <nav className="flex space-x-7 justify-center items-center mr-6">
          <ul className="flex space-x-4">
            <li><Link to="/">Home</Link></li>
            <li><rs.Link className='cursor-pointer' to="services" smooth={true}  spy={true} duration={500} offset={50}>Services</rs.Link></li>
            <li><rs.Link  className='cursor-pointer' to="stats" smooth={true}  spy={true} duration={500} offset={50}>Statistics</rs.Link></li>
            <li><rs.Link to="about" smooth={true}   className='cursor-pointer' spy={true} duration={500} offset={50}>About</rs.Link></li>
            <li><rs.Link to="contact" smooth={true}  spy={true} duration={500}  className='cursor-pointer' offset={50}>Contact</rs.Link></li>
          </ul>
        </nav>

        {CurrentUser && CurrentUser.auth ? (
          <>
            <div className='bg-red-700 h-9 w-9 rounded-full ml-auto flex' onClick={() => setIsOpen(!isOpen)}>
              <img className='rounded-full' src={`http://localhost:8000/profiles/${CurrentUser.data.user[0].image}`} alt="Profile" />
            </div>
            {isOpen && <Dropdown />}
          </>
        ) : (
          <div className="flex space-x-5 mr-8">
            <Link to={'/login'} className="p-3 px-8 bg-red-800 rounded-sm text-white">Login</Link>
            <Link to={'/register'} className="p-3 px-8 bg-gray-200 text-red-700 rounded-sm">Sign Up</Link>
          </div>
        )}
      </header>
      <main>
        <Outlet />
       
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
