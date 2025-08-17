import React from 'react';
import { Link } from 'react-router-dom';
import { BsEmojiFrown } from "react-icons/bs";


export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-800 text-white" style={{ fontFamily: "poppins" }}>

      <BsEmojiFrown className="text-6xl mb-4"/>
      <h1 className="text-6xl font-bold mb-8">404</h1>
      <p className="text-xl mb-4">Oops! Page not found</p>
      <p className="text-lg mb-8">The page you are looking for might have been removed or is temporarily unavailable.</p>
      <Link to="/" className="text-lg underline">Go back to homepage</Link>
    </div>
  );
}
