import { useAppContext } from "../../api/AppContext";
import { IoMdHome } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { MdArchive } from "react-icons/md";
import { IoLogOut } from "react-icons/io5";
import { useEffect } from "react";

export const Dropdown = () => {
  const { RemoveToken, CurrentUser, NotificationSocket } = useAppContext();
  const navigate = useNavigate();

  
  const handleItemClick = (item) => {
    console.log(`Clicked on ${item}`);
  };

  return (
    <div className="absolute right-16 top-24 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-xl z-50">
      <ul className="py-2">
        <li className="hover:bg-gray-100 cursor-pointer">
          {CurrentUser.data.user[0] ? (
            <>
              <div className="flex items-center px-4 py-3 bg-gray-50 rounded-t-lg border-b border-gray-200">
                <img
                  src={`http://localhost:8000/profiles/${CurrentUser.data.user[0].image} `}
                  className="rounded-full w-12 h-12 mr-3 border-2 border-indigo-600 shadow-md"
                  alt="User Profile"
                />
                <div className="flex flex-col">
                  <h1 className="font-semibold text-gray-800">{CurrentUser.data.user[0].name}</h1>
                  <p className="text-gray-500 text-sm">{CurrentUser.data.user[0].email}</p>
                </div>
              </div>
            </>
          ) : (
            <div className="flex justify-center py-4">Loading...</div>
          )}
        </li>

        <li
          className="hover:bg-indigo-50 cursor-pointer p-4 flex items-center space-x-3 transition duration-200"
          onClick={() => handleItemClick("Home")}
        >
          <IoMdHome className="text-[22px] text-indigo-600" />
          <span className="text-gray-700">Home</span>
        </li>

        <div className="px-4 flex flex-col space-y-2 my-2">
          <Link
            to={"/myorders"}
            className="hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer flex items-center space-x-2 p-2 rounded-md transition duration-200"
          >
            <span className="text-gray-700">Commands</span>
          </Link>

          <li
            className="hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer flex items-center space-x-2 p-2 rounded-md transition duration-200"
            onClick={() => handleItemClick("Archive")}
          >
            <MdArchive className="text-[22px] text-indigo-600" />
            <span>Archive</span>
          </li>
        </div>

        <li className="border-t border-gray-200">
          <li
            className="hover:bg-indigo-50 cursor-pointer p-4 flex items-center space-x-3 transition duration-200"
            onClick={() => { 
              RemoveToken();
              navigate("/login");
            }}
          >
            <IoLogOut className="text-[22px] text-red-500" />
            <span className="text-gray-700">Log Out</span>
          </li>
        </li>
      </ul>     
    </div>
  );
};
