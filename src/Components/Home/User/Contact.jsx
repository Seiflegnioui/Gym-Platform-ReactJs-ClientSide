import React, { useState } from "react";
import axiosClient from "../../../api/axiosClient";
import cntct from "../../../assets/ctc.png";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(localStorage.getItem("CONTACT-MAIL") === "true");
  const myAxios = axiosClient();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = { name, email, message };
    console.log(formData)

    try {
      const response = await myAxios.post("/auth/contact", formData);

      if (response.status === 200) {
        localStorage.setItem("CONTACT-MAIL", "true");
        setIsSent(true);
        
        setName("");
        setEmail("");
        setMessage("");
      } else {
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div
      id="contact"
      className="max-w-5xl mx-auto p-6 flex flex-col md:flex-row items-center justify-center mt-10 bg-gray-50 rounded-lg shadow-lg"
    >
      {isSent ? (
        <div className="text-center text-lg font-medium text-red-800">
          Thank you for contacting us! The admins will review your message soon.
        </div>
      ) : (
        <div className="flex-1 p-6 bg-white rounded-lg shadow-md">
          <h2 className="text-3xl font-bold text-center mb-6 text-red-800">
            Get in Touch!
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full p-2 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-red-800"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full p-2 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-red-800"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="4"
                required
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 block w-full p-2 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-red-800"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 bg-red-800 text-white font-semibold rounded-md shadow hover:bg-red-500 transition duration-200"
            >
              Send Message
            </button>
          </form>
        </div>
      )}

      {/* Display Image */}
      <div className="flex-1 mt-6 md:mt-0 md:ml-6">
        <img
          src={cntct}
          alt="Random"
          className="w-full h-full object-cover rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
