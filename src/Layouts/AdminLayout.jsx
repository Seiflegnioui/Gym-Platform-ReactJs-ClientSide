import React, { useEffect, useState } from "react";
import SideBar from "./admin/SideBar";
import { Outlet, useNavigate } from "react-router-dom";
import { useAppContext } from "../api/AppContext";
import axiosClient from "../api/axiosClient";
import { FaBell } from "react-icons/fa";
import { BounceLoader } from "react-spinners";
import Alert from "../Components/admin/Alert";
import SupModal from "../Components/modals/SupModel";
import logo from "../assets/PUMPSHOT-LOGO-FINAL.png";

const myAxios = axiosClient();
export default function AdminLayout() {
  // this approach is just before i set my appi i wiil handle each role not just the token
  const { GetToken, ShowDeleteAlert, setCurrentUser, CurrentUser } =
    useAppContext();
  const Token = GetToken();
  const navigate = useNavigate();

  const myAxios = axiosClient();
  const checkForToken = async () => {
    try {
      const { data } = await myAxios.get("/Auth");
      setCurrentUser({ auth: true, data, guard: "admin" });
      console.log({ auth: true, data, guard: "admin" });

      if (!data.user[0].isAdmin) {
        navigate("/store");
      }
    } catch (error) {
      if (error.response.status === 401)
        setCurrentUser({ auth: false, data: null, guard: null });
      navigate("/");
    }
  };

  useEffect(() => {
    checkForToken();
  }, []);

  return (
    <section style={{ fontFamily: "poppins" }} className="text-[14px] ">
      {ShowDeleteAlert ? <Alert /> : ""}

      <div className="flex">
        <aside className="flex-none z-0">
          {CurrentUser ? (
            <SideBar />
          ) : (
            <div className="h-screen bg-gray-200 font-medium w-72 py-4 px-6 fixed flex items-center justify-center">
              <BounceLoader className="text-red-800" />
            </div>
          )}
        </aside>

        <main className="flex-grow pl-72 bg-gray-100 ">
          {" "}
          {/* Adjust the left padding */}
          <div className="flex border shadow-slate-400 rounded-sm py-3 bg-white items-center h-14 ">
          <div className="flex items-center space-x-3">
          <img className="w-12 h-12 m-2" src={logo} alt="PumpShot Logo" />
        </div>
          </div>
          <Outlet />
        </main>
      </div>
    </section>
  );
}
