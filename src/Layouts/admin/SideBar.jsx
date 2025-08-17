import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { data } from "./data.jsx";
import { useAppContext } from "../../api/AppContext.jsx";

export default function SideBar() {
  const [SubMenu, setSubMenu] = useState([]);
  const [SubName, setSubName] = useState("");
  const { RemoveToken,active, setCurrentUser, CurrentUser } =
  useAppContext();
  const navigate=useNavigate()
  
  
  const ShowSubMenu = (name) => {
    setSubName(name);
    let golobalobj = data.filter((item) => item.name === name);
    setSubMenu(golobalobj[0].submenu);
  };

  const DisplaySubMenu = () => {
    return (
        <div className=" bg-gray-200  mx-2 p-2 flex flex-col space-y-1 text-sm"   style={{ fontFamily: 'poppins' }}>
            {
                SubMenu.map((menu, index) => { 
                return (
                    <Link oncl to={menu.path} key={index} className=" w-40 h-6 flex items-center cursor-pointer">
                        <span className="mr-2">{menu.icon}</span>
                    <p>{menu.sub}</p>
                    </Link>
                );
                })
            }
        </div>

    )
  };

  return (
    <div className="h-full bg-gray-200 font-medium w-72 py-4 px-6 fixed "  style={{ fontFamily: 'poppins' }}>
      {CurrentUser && console.log(CurrentUser)
      }
      {CurrentUser &&
      <>
        <div className="flex justify-center items-center ">
      <div className="text-[26px] font-bold my-6 text-red-800">PumpShot Administration</div>
        </div>
      <div className="flex items-center justify-center space-x-3 mb-6 ">
        <img className="rounded-full h-11 w-11" src={`http://localhost:8000/profiles/${CurrentUser.data.user[0].image}`}/>
        <div>
          <p className="text-[13px] ">
          {CurrentUser.data.user[0].name}
          </p>
        <p className="text-[13px] text-gray-600">{CurrentUser.data.user[0].email}</p>
        </div>
      </div>
      <ul className="space-y-6">
        {data.map((item) => {
          const { name, path, icon } = item;
          if (name === "Log Out") {
            return (
              <div key={name} >
                <li onClick={()=>{RemoveToken();navigate('/login')}} className="cursor-pointer flex items-center space-x-3 ">
                  <span>{icon}</span>
                  <p className="block">{name}</p>
                </li>
              </div>
            );
          } else {
            return (
              <div key={name} onMouseOver={() => ShowSubMenu(name)} onMouseLeave={()=>{setSubName('');setSubMenu([])}}
              >
                <Link to={path}
                  className={`flex items-center space-x-3 cursor-pointer ${active === path ? "text-white bg-red-800 p-2 rounded-lg hover:text-gray-100" : ''}`}
                >
                  <span>{icon}</span>
                  <a className={`block  ${active === path ? "text-white hover:text-gray-100" : ''}`} >{name}</a>
                </Link>
                {SubMenu.length !== 0 && SubName === name
                  ? DisplaySubMenu()
                  : ""}
              </div>
            );
          }
        })}
      </ul>
      </>
      }
    </div>
  );
}
