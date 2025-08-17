import React, { useState, useEffect } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { Dropdown } from "./User/DropDown";
import { useAppContext } from "../api/AppContext";
import Footer from "../Components/Home/Footer";
import General from "../Components/Home/General";
import logo from "../assets/PUMPSHOT-LOGO-FINAL.png";

export default function CoachLayout() {
  const [Auth, setAuth] = useState(null);
  const navigate = useNavigate()
  const { isOpen, setIsOpen, Token, Render, setCurrentUser, CurrentUser } =
    useAppContext();

  const myAxios = axiosClient();
  const checkForToken = async () => {
    try {
      const { data } = await myAxios.get("/Auth");
      console.log(data)
      if(Object.keys(data.user[0]).includes('height'))
        setCurrentUser({ auth: true, data,guard:"coach" });
      else
        setCurrentUser({ auth: true, data,guard:"user"  });
        
    } catch (error) {
      setCurrentUser(null);
      navigate('/')
    }
  };

  useEffect(() => {
    console.log("data")

    checkForToken();
  }, []);
  return (
    <div>
      <header className="shadow-sm shadow-gray-400 h-24 flex justify-center items-center font-semibold space-x-20">
      <div className="flex items-center ">
        <img className="w-12 h-12" src={logo} />
        <h1 className="font-bold text-2xl ">Pump Shot</h1>
      </div>
        {CurrentUser && CurrentUser.auth ? (
          <>
            <div
              className="bg-red-700 h-9 w-9 rounded-full ml-auto flex"
              onClick={() => setIsOpen(!isOpen)}
            >
              <img
                className="rounded-full"
                src={`http://localhost:8000/Coachs/${CurrentUser.data.user[0].image}`}
              />
            </div>
            {isOpen && <Dropdown user={CurrentUser.data} />}
          </>
        ) : (
          <div className="flex space-x-5 mr-8">
            <Link
              to={"/login"}
              className="p-3 px-8 bg-red-600 rounded-sm text-white "
            >
              Login
            </Link>
            <Link
              to={"/register"}
              className="p-3 px-8 bg-gray-200 text-red-700 rounded-sm"
            >
              Sign Up
            </Link>
          </div>
        )}
      </header>
      <main className='my-12'>
        {<Outlet />}
        </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}
