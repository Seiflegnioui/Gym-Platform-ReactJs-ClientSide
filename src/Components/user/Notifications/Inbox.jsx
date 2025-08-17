import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Inbox({ inboxItems }) {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="w-[500px] max-h-screen bg-gray-50 border border-gray-200 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Inbox</h2>
        {inboxItems.length === 0 ? (
          <p className="text-gray-500">No notifications</p>
        ) : (
          inboxItems.map((item) => (
            <Link
              to={`/notification/${item._id}`}
              key={item._id}
              onClick={() => setActiveId(item._id)}
              className={`flex items-center p-3 mb-2 border-b border-gray-200 rounded-md transition-colors duration-300 ${
                item.seen ? 'bg-white' : 'bg-yellow-100'
              } ${activeId === item._id ? 'bg-gray-300' : ''}`}
            >
              <div className="flex-1">
                <p className="flex items-center font-semibold text-md">
                  {!item.seen && <span className="bg-red-500 w-2 h-2 rounded-full mr-2"></span>}
                  {item.title}
                </p>
                <p className="text-sm text-gray-600">
                  {item.content ? `${item.content.substring(0, 100)}...` : 'No content available'}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
