import React, { createContext, useContext, useEffect, useState } from "react";
import { io } from "socket.io-client";

const GymediaContext = createContext();

export default function AppContext({ children }) {

  const [NotificationSocket, setNotificationSocket] = useState(null);
  const [CurrentUser, setCurrentUser] = useState(null);
  
  useEffect(() => {
    const socket = io("http://localhost:8000", {
      transports: ["websocket"],
    });
    setNotificationSocket(socket);
  
    socket.on("connect", () => {
      console.log(`Connected with socket ID: ${socket.id}`);
    });
  
    if (CurrentUser && CurrentUser.user && CurrentUser.user[0] && CurrentUser.user[0]._id) {
      socket.emit("join_room",CurrentUser.user[0]._id);

      console.log("Joined room");
    } else {
      console.error("CurrentUser is null or not properly defined");
    }
  
    return () => {
      socket.disconnect();
      console.log("Socket disconnected");
    };
  }, [CurrentUser]);  // Ensure the effect re-runs when CurrentUser is set
  

  const [isOpen, setIsOpen] = useState(false);
  const [NotifTabIsOpen, setNotifTabIsOpen] = useState(false);
  const [active, setActive] = useState("");
  const [StoreComponent, setStoreComponent] = useState({
    component: "supplements",
    active: true,
  });

  // Modals And Alert
  const [ShowDeleteAlert, setShowDeleteAlert] = useState(null);
  const [SupModalData, setSupModalData] = useState(null);
  const [CatModalData, setCatModalData] = useState(null);
  const [MaterialModalData, setMaterialModalData] = useState(null);


  // Conditional Rendering
  const [Render, setRender] = useState(false);

  // Pagination
  const [CurrentPage, setCurrentPage] = useState(1);


  const StoreToken = (token) => {
    localStorage.setItem("ACCESS_TOKEN", token);
  };

  const GetToken = () => {
    return localStorage.getItem("ACCESS_TOKEN") || null;
  };

  const RemoveToken = () => {
    return localStorage.removeItem("ACCESS_TOKEN");
  };

  return (
    <GymediaContext.Provider
      value={{
        StoreToken,
        RemoveToken,
        GetToken,
        isOpen,
        setIsOpen,
        active,
        setActive,
        setShowDeleteAlert,
        ShowDeleteAlert,
        setRender,
        Render,
        SupModalData,
        CurrentPage,
        setCurrentPage,
        setSupModalData,
        CatModalData,
        setCatModalData,
        MaterialModalData,
        setMaterialModalData,
        StoreComponent,
        setStoreComponent,
        NotificationSocket,
        setCurrentUser,
        CurrentUser,
        NotifTabIsOpen,
        setNotifTabIsOpen,
      }}
    >
      {NotificationSocket && children}
    </GymediaContext.Provider>
  );
}

export const useAppContext = () => {
  return useContext(GymediaContext);
};
