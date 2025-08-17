import React from 'react';

export default function DashGraphs() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6 space-y-10 bg-gradient-to-r from-white to-red-50">
      {/* Main Title */}
      <h1 className="text-3xl font-bold mb-4 flex items-center">
        About PumpShot
        <hr className="flex-grow border-t-2 border-red-800 ml-4" />
      </h1>
      <hr />      
      {/* Cards Container */}
      <div className="flex flex-wrap justify-center gap-6">
        {/* Dashboard Card */}
        <div className="max-w-md bg-white shadow-lg rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
          <img
            src="https://picsum.photos/seed/1/400/250"
            alt="Random"
            className="w-full h-56 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Dashboard Access</h2>
            <p className="text-gray-600 mb-6">
              Access the dashboard to view and manage all data, settings, and analytics. Quickly review statistics and take action on essential administrative tasks.
            </p>
            <button
              onClick={() => (window.location.href = '/dashboard')}
              className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
            >
              Go to Dashboard
            </button>
          </div>
        </div>

        {/* Add Supplement Card */}
        <div className="max-w-md bg-white shadow-lg rounded-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
          <img
            src="https://picsum.photos/seed/2/400/250"
            alt="Random"
            className="w-full h-56 object-cover"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Add Supplement</h2>
            <p className="text-gray-600 mb-6">
              Easily add new supplements to the database with detailed information for customers. Keep track of all supplements in inventory and update product details as needed.
            </p>
            <button
              onClick={() => (window.location.href = '/suplements')}
              className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
            >
              Add Supplement
            </button>
          </div>
        </div>

       
      </div>
    </div>
  );
}
