import React, { useEffect, useState } from "react";
import Select from "react-select";
import axiosClient from "../../../api/axiosClient";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../../api/AppContext";
import { FaPlusCircle } from "react-icons/fa";


export const options = [
  { value: "Creatine", label: "Creatine" },
  { value: "Protein Way", label: "Protein Way" },
  { value: "Weight Gainer", label: "Weight Gainer" },
  { value: "Amino Acid", label: "Amino Acid" },
];
export default function Add() {
  const navigate=useNavigate()
  const myAxios = axiosClient()
  const { SupModalData,setSupModalData,setActive } = useAppContext();

  useEffect(()=>{
    setActive('/suplements')
  },[])


  const handleSubmit = async(event) => {
    event.preventDefault();
    const  data = new FormData(event.target)
    try {
      
      await myAxios.post('/suplements',data)
      setSupModalData({name:data.name,operation:'added'})
      navigate('/suplements')
    } catch (error) {
      console.log(error);
    }

  };

  return (
    <div className="p-8 bg-gradient-to-r bg-white rounded-lg shadow-lg max-w-3xl mx-auto m-4"  style={{ fontFamily: "poppins" }}>
  <h2 className="text-3xl font-extrabold  mb-6 border-b-4 border-red-800 pb-2 flex items-center space-x-4"><FaPlusCircle className='mr-4'/> Add Supplement</h2>
  <form onSubmit={handleSubmit} className="space-y-6">

    <div className="flex flex-col space-y-2">
      <label htmlFor="name" className="text-sm font-semibold text-gray-700">Name:</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Name Of Supplement"
        className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
      />
    </div>

    <div className="flex flex-col space-y-2">
      <label htmlFor="description" className="text-sm font-semibold text-gray-700">Description:</label>
      <textarea
        id="description"
        name="description"
        placeholder="Describe The Supplement"
        className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
        rows="4"
      ></textarea>
    </div>

    <div className="flex flex-col space-y-2">
      <label className="text-sm font-semibold text-gray-700">Category:</label>
      <Select
        className="outline-none"
        options={options}
        name="sup_category"
      />
    </div>

    <section className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="qty" className="text-sm font-semibold text-gray-700">Quantity:</label>
        <input
          id="qty"
          name="qty"
          type="number"
          placeholder="Quantity"
          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
        />
      </div>

      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="price" className="text-sm font-semibold text-gray-700">Price:</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="Price"
          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
        />
      </div>

      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="discount" className="text-sm font-semibold text-gray-700">Discount:</label>
        <input
          id="discount"
          name="discount"
          type="number"
          placeholder="Discount"
          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
        />
      </div>
    </section>

    <div className="flex flex-col space-y-2">
      <label className="text-sm font-semibold text-gray-700">Select Images:</label>
      <input
        name="images"
        type="file"
        multiple
        className="border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
      />
      <p className="text-xs text-gray-500 mt-1">Select 4 images (e.g., front, back, left, and right)</p>
    </div>

    <button
      type="submit"
      className="w-full bg-red-800 text-white py-3 px-6 rounded-md shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition duration-300"
    >
      Submit
    </button>
  </form>
</div>

  );
}
