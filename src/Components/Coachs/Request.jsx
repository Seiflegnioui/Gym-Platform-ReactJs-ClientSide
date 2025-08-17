import React, { useState, useEffect } from "react";
import axiosClient from "../../api/axiosClient";
import { MdVerified } from "react-icons/md";
import { Link } from "react-router-dom";

export default function Request() {
  const myAxios = axiosClient();
  const [gyms, setGyms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [Done, setDone] = useState(false);
  const [StorageObject, setStorageObject] = useState(null);

  const [newGym, setNewGym] = useState("");

  useEffect(() => {
    const storedData = localStorage.getItem("COACH/REQUEST/SENT");
    if (storedData) {
      setStorageObject(JSON.parse(storedData));
    }
  }, []);

  const handleAddGym = () => {
    if (newGym && !gyms.includes(newGym)) {
      setGyms((prevState) => [...prevState, newGym]);
      setNewGym("");
    }
  };

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();


    const data = new FormData(e.target);
    data.append("gyms", gyms);

    console.log(...data.entries());

    try {
      const response = await myAxios.post("/coach/request", data);
      console.log(response.data);
      localStorage.setItem("COACH/REQUEST/SENT", JSON.stringify(response.data));
      setDone(true)
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Request Form</h1>
      {StorageObject   ? (
        <div className="max-w-4xl mx-auto p-8 bg-white shadow-md rounded-lg border border-gray-200">
          <div className="flex items-center space-x-4 mb-6">
            <MdVerified className="text-red-500 text-4xl" />
            <h1 className="text-3xl font-bold text-gray-800">
              Request Successful
            </h1>
          </div>
          <p className="text-lg text-gray-700 font-semibold mb-4">
            Dear {StorageObject.name},
          </p>
          <p className="text-lg text-gray-700 mb-4">
            We are pleased to inform you that your CV has been successfully
            received and submitted for consideration. We appreciate the time and
            effort you have put into your application.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            Our team is currently reviewing your information and will reach out
            to you via email "{StorageObject.email}" and phone "
            {StorageObject.phone}" if any additional details are needed or to
            discuss the next steps. We strive to ensure a thorough review
            process, and we will keep you updated on the progress of your
            application.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Thank you once again for your interest and effort. We look forward
            to the opportunity to potentially work with you. Should you have any
            questions or require further assistance in the meantime, please do
            not hesitate to contact us.
          </p>
          <div className="flex justify-center">
            <Link
              to={"/"}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Back to Home
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-lg font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                maxLength="30"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-lg font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                maxLength="30"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="datenaiss"
                className="block text-lg font-medium text-gray-700"
              >
                Date of Birth
              </label>
              <input
                type="date"
                id="datenaiss"
                name="datenaiss"
                required
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            </div>

            <div class="flex items-center justify-center w-full">
              <label
                for="dropzone-file"
                class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-200 hover:bg-gray-100 dark:border-gray-300 "
              >
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg
                    class="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 20 16"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                    />
                  </svg>
                  <p class="mb-2 text-sm text-gray-500 dark:text-gray-400">
                    <span class="font-semibold">Click to upload</span> or drag
                    and drop
                  </p>
                  <p class="text-xs text-gray-500 dark:text-gray-400">
                    SVG, PNG, JPG or GIF (MAX. 800x400px)
                  </p>
                </div>
                <input
                  id="dropzone-file"
                  type="file"
                  name="image"
                  class="hidden"
                />
              </label>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="cin"
                className="block text-lg font-medium text-gray-700"
              >
                CIN
              </label>
              <input
                type="text"
                id="cin"
                name="cin"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="pays"
                className="block text-lg font-medium text-gray-700"
              >
                Country
              </label>
              <input
                type="text"
                id="pays"
                name="pays"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="city"
                className="block text-lg font-medium text-gray-700"
              >
                City
              </label>
              <input
                type="text"
                id="city"
                name="city"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="address"
                className="block text-lg font-medium text-gray-700"
              >
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-lg font-medium text-gray-700"
            >
              phone
            </label>
            <input
              type="number"
              id="phone"
              name="phone"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          </div>

          {/* Height and Weight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="height"
                className="block text-lg font-medium text-gray-700"
              >
                Height
              </label>
              <input
                type="text"
                id="height"
                name="height"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="weight"
                className="block text-lg font-medium text-gray-700"
              >
                Weight
              </label>
              <input
                type="text"
                id="weight"
                name="weight"
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="experiences"
              className="block text-lg font-medium text-gray-700"
            >
              Experiences
            </label>
            <textarea
              id="experiences"
              name="experiences"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              rows="3"
            />
          </div>

          {/* Certificates
          <div class="flex items-center justify-center w-full">
              <input type="file" name="certificates"/>
            </div> */}
         

          <div>
            <label
              htmlFor="about"
              className="block text-lg font-medium text-gray-700"
            >
              About
            </label>
            <textarea
              id="about"
              name="about"
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              rows="3"
            />
          </div>

          {/* Gyms */}
          <div>
            <label
              htmlFor="gyms"
              className="block text-lg font-medium text-gray-700"
            >
              Gyms
            </label>
            <div className="flex flex-wrap gap-2 mb-4">
              {gyms.map((gym, index) => (
                <span
                  key={index}
                  className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  {gym}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newGym}
                onChange={(e) => setNewGym(e.target.value)}
                className="block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="Add a new gym"
              />
              <button
                type="button"
                onClick={handleAddGym}
                className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Add
              </button>
            </div>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-red-700 hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-offset-2 "
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
