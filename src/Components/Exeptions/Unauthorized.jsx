import React from 'react';
import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-800 text-white" style={{ fontFamily: "poppins" }}>
      <h1 className="text-6xl font-bold mb-8">401</h1>
      <p className="text-xl mb-4">Unauthorized Action</p>
      <p className="text-lg mb-8">You are not authorized to access this page.</p>
      <Link to="/" className="text-lg underline">Go back to homepage</Link>
    </div>
  );
}
