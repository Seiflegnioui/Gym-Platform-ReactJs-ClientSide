import React from 'react';
import { IoIosDocument } from "react-icons/io";
import { Link } from 'react-router-dom';

export default function NotifDropDown({ notifications }) {
  return (
    <div className="absolute right-96 top-28 w-96 max-h-80 bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden z-50">
        <h2 className="text-lg font-bold m-4">Notifications</h2>
      <div className="w-96 max-h-screen bg-gray-50 border border-gray-200 overflow-y-auto ">
        {notifications.length === 0 ? (
          <p className="text-gray-500">No notifications</p>
        ) : (
          notifications.map((notification) => (
            <Link
              to={`/notification/${notification._id}`}
              key={notification._id}
              className={`flex items-start p-3 mb-2 border-b border-gray-200 rounded-md transition-transform duration-300 ease-in-out ${
                notification.seen ? 'bg-gray-50' : 'bg-yellow-100'
              }`}
            >
              <div className="flex-1">
                <p className="font-semibold text-sm">{notification.title}</p>
                <p className="text-sm text-gray-600">{notification.content.substring(0, 100)}...</p>
                {notification.document && (
                  <div className='flex items-center bg-white rounded-lg text-sm text-gray-950 p-2 mt-2'>
                    <IoIosDocument className='mr-2' />
                    <p className='text-sm text-gray-800'>Document</p>
                  </div>
                )}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
