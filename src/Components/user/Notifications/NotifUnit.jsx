import React from "react";
import { IoMdDocument } from "react-icons/io";

export default function NotifUnit({ notification }) {
  return (
    <div
      className={`p-6 border  shadow-sm ${
        notification.seen ? "bg-gray-50" : "bg-yellow-50"
      } border-gray-100 max-w-screen h-screen mx-auto mb-4`}
    >
      <div className="flex items-start mb-4">
        <div className="flex-shrink-0">
          {/* Optional: Add an icon for the notification type */}
          <svg
            className={`w-8 h-8 ${
              notification.seen ? "text-gray-400" : "text-yellow-600"
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 8v4l2 2m-2 4v2m4-6h-4m8 0a10 10 0 11-20 0 10 10 0 0120 0z"
            ></path>
          </svg>
        </div>
        <div className="ml-4 flex-1">
          <p className="text-xs text-gray-500">By PumpShot Team</p>
          <h2 className="text-xl font-semibold mt-1">
            {notification.title || "No Title"}
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            {notification.createdAt || "Date not available"}
          </p>
          <p className="text-gray-700 mt-2">
            {notification.content || "No content available"}
          </p>
        </div>
      </div>
      {notification.document && (
        <div className="flex items-center mt-4">
          <IoMdDocument className="text-blue-600 mr-2" />
          <a
            href={notification.document}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm"
          >
            View Document
          </a>
        </div>
      )}
    </div>
  );
}
