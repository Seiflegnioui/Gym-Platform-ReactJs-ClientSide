import React, { useEffect, useState } from "react";
import NotifUnit from "./NotifUnit";
import Inbox from "./Inbox";
import { useParams } from "react-router-dom";
import axiosClient from "../../../api/axiosClient";
import { useAppContext } from "../../../api/AppContext";

export default function Index() {
  const [inboxItems, setInboxItems] = useState([]);
  const [NotifItem, setNotifItem] = useState(null);
  const myAxios = axiosClient();
  const { id } = useParams();
  const {Render,setRender} = useAppContext()

  const fetchNotifications = async () => {
    try {
      const { data } = await myAxios.get("/notifications");
      NotificationUnit(data);
      setInboxItems(data || []);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const NotificationUnit = (data) => {
    const res = data.filter((notif) => notif._id === id);
    setNotifItem(res[0]);
    return res;
  };

  const MarkSeen = async () => {
    try {
      const { data } = await myAxios.put(`notifications/${id}`);
      return data;
    } catch (error) {
      console.log(error);
      throw error;
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  useEffect(() => {
    const currentNotif = NotificationUnit(inboxItems);
    if (!currentNotif.seen)
      MarkSeen(currentNotif._id).then((res) => {
        setRender(!Render)
      });
  }, [id]);

  return (
    <div className="flex">
      <aside>{inboxItems && <Inbox inboxItems={inboxItems} />}</aside>
      <main>{NotifItem && <NotifUnit notification={NotifItem} />}</main>
    </div>
  );
}
