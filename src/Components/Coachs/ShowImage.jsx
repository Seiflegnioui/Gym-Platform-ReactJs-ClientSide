import React, { useEffect } from 'react';

export default function ShowImage({ image, close }) {
  useEffect(() => {
    console.log("Image modal mounted...");
  }, []);

  return (
    <div
      onClick={() => { close(null); }}
      className="fixed bg-black bg-opacity-70 inset-0 flex items-center justify-center z-50"
    >
      <section className="bg-white rounded-lg shadow-md w-full max-w-lg p-6 relative border border-gray-200 overflow-hidden">
        <img src={`http://localhost:8000/posts/${image}`} alt="Full Size" />
      </section>
    </div>
  );
}
