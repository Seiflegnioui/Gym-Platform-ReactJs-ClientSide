import React, { useEffect, useState } from "react";
import { TiThMenu } from "react-icons/ti";
import {
  IoSearchSharp,
  IoChatbubbleEllipsesSharp,
  IoClose,
} from "react-icons/io5";
import { useAppContext } from "../../api/AppContext";
import { Dropdown } from "./DropDown";
import axiosClient from "../../api/axiosClient";
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdNotifications } from "react-icons/io";
import NotifDropDown from "./NotifDropDown";
import logo from "../../assets/PUMPSHOT-LOGO-FINAL.png";
const NavBar = ({ auth }) => {
  const {
    isOpen,
    setIsOpen,
    Token,
    Render,
    NotificationSocket,
    NotifTabIsOpen,
    setNotifTabIsOpen,
  } = useAppContext();
  const [cardCount, setcardCount] = useState(0);
  const [Notifications, setNotifications] = useState(null);
  const [notSeen, setnotSeen] = useState(false);

  const myAxios = axiosClient();

  const getCard = async () => {
    try {
      const { data } = await myAxios.get("/card");
      console.log(data);
      setcardCount(data.materials.length + data.supplements.length);
    } catch (error) {}
  };

  const getNotification = async () => {
    try {
      const { data } = await myAxios.get("/notifications");
      setNotifications(data);
      data.some((notif) => {
        if (!notif.seen) {
          setnotSeen(true);
        }
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCard();
    getNotification();
  }, [Render]);

  NotificationSocket.on("new_notification", () => {
    console.log("admin approve");
    getNotification();
  });

  return (
    <header className="shadow-sm shadow-gray-400 h-24 flex justify-center items-center font-semibold space-x-20">
      <div className="flex items-center space-x-3">
        <img className={"w-12 h-12"} src={logo} />
        <Link to='/' className="font-bold text-2xl ">Pump Shot</Link>
      </div>  

      <form>
        <div className="relative ml-8 items-center overflow-hidden">
          <div
            className="border border-red-100 font-serif shadow-sm shadow-slate-100 rounded-sm p-1 flex items-center overflow-hidden bg-gray-200"
            style={{ fontFamily: "poppins" }}
          >
            
            <input
              type="text"
              name="search"
              placeholder="Search Here"
              className="w-[270px] h-8 px-3 py-2 outline-none bg-transparent placeholder-gray-400"
            />
            <IoSearchSharp className="mr-4" />
          </div>
        </div>
      </form>
      {auth.auth ? (
        <section className="flex items-center space-x-8">
          <Link to={"/mycard"}>
            <FaCartShopping className="text-3xl" />
            {cardCount != 0 ? (
              <div className="bg-red-500 rounded-full flex justify-center h-4 w-4 text-[12px] text-white absolute">
                {cardCount}
              </div>
            ) : (
              ""
            )}
          </Link>
          <div className="relative inline-block">
            {NotificationSocket && (
              <IoMdNotifications
                onClick={() => {
                  setNotifTabIsOpen(!NotifTabIsOpen);
                  setIsOpen(false);
                  console.log(Notifications);
                }}
                className="text-3xl cursor-pointer"
              />
            )}
            {notSeen && (
              <div className="absolute bottom-0 right-0 transform translate-x-1/2 translate-y-1/2 bg-red-500 rounded-full h-2 w-2 flex items-center justify-center text-[12px] text-white">
                <span className="block"></span>
              </div>
            )}
          </div>
          {NotifTabIsOpen && Notifications ? (
            <NotifDropDown notifications={Notifications} />
          ) : (
            ""
          )}
          <div
            className="bg-red-700 h-9 w-9 rounded-full ml-auto flex cursor-pointer"
            onClick={() => {
              setIsOpen(!isOpen);
              setNotifTabIsOpen(false);
            }}
          >
            <img
              className="rounded-full"
              src={`http://localhost:8000/profiles/${auth.data.user[0].image}`}
            />
          </div>
        </section>
      ) : (
        <div className="flex space-x-5 mr-8">
          <Link
            to={"/login"}
            className="p-3 px-8 bg-red-800 rounded-sm text-white "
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
      {isOpen ? <Dropdown user={auth.data} /> : ""}
    </header>
  );
};

export default NavBar;
