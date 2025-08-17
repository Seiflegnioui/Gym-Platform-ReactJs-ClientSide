import React, { useEffect, useState } from "react";
import Select from "react-select";
import axiosClient from "../../../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../../../api/AppContext";
import { FaPlusCircle } from "react-icons/fa";
import { MdEdit, MdDeleteOutline } from "react-icons/md";
import { GetCategoriesAsOptions } from "../../../Features/GetCategories";



export default function Add() {
  const [Material, setMaterial] = useState({});
  const [Images, setImages] = useState(null);
  const [ImagesOrder, setImagesOrder] = useState([]);
  const [ImagesToEdit, setImagesToEdit] = useState({
    first:null,
    second:null,
    third:null,
    fourth:null
  });
  const [options,setOptions]=useState([])
  const { id } = useParams();
  const navigate=useNavigate()
  const myAxios = axiosClient()
  const { setActive,setCatModalData } = useAppContext();

  const GetMaterial = async () => {
    try {
      const { data } = await myAxios.get(`/material/${id}`);
      console.log();
      setMaterial(data);
      setImages(data.images);
    } catch (error) {}
  };

  
  useEffect(()=>{
    const fetchOptions = async () => {
      setActive(`/material`);
      const categoriesOptions = await GetCategoriesAsOptions();
      setOptions(categoriesOptions);
  };
  
  fetchOptions();
    setActive('/material')
    GetMaterial();
  },[])

  const HandleImages = (e) => {
    // Update the ImagesToEdit state
    setImagesToEdit(prev => ({
        ...prev,
        [e.target.name]: e.target.files[0]
    }));

    // Get the new order from the target's ID
    const newOrder = parseInt(e.target.id);

    // Update the ImagesOrder state
    setImagesOrder(prevState => {
        // Create a new array for the updated order
        let updatedOrder = [...prevState];

        // Remove the number if it already exists
        if (prevState.includes(newOrder)) {
            updatedOrder = prevState.filter(item => item !== newOrder);
        }

        // Add the number to the end of the array
        updatedOrder.push(newOrder);

        return updatedOrder;
    });
};



  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = new FormData(event.target);

    if(ImagesOrder.length>0){
      data.append('images', ImagesToEdit.first || null);
      data.append('images', ImagesToEdit.second || null);
      data.append('images', ImagesToEdit.third || null);
      data.append('images', ImagesToEdit.fourth || null);
    }
    data.append('imagesOrder', JSON.stringify(ImagesOrder));
    data.append('g_rating', Material.g_rating);

;

    
    try {
      console.log(...data.entries())
      await myAxios.put(`/material/${id}`, data);
      setCatModalData({ name: data.get('name'), operation: 'updated' });
      navigate('/suplements');
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className="p-8 bg-gradient-to-r bg-white rounded-lg shadow-lg max-w-3xl mx-auto m-4"  style={{ fontFamily: "poppins" }}>
      {Material? 
      <>
  <h2 className="text-3xl font-extrabold  mb-6 border-b-4 border-red-600 pb-2 flex items-center space-x-4"><FaPlusCircle className='mr-4'/> Edit {Material.name}</h2>
<section className="flex items-center space-x-4 w-full justify-center flex-wrap" >
  {Images && (
    <>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Materials/${Material.image}`} />
        <input name="first" id="0" type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" onChange={HandleImages} />
      </div>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Materials/${Images[0]}`} />
        <input id="1" onChange={HandleImages} name="second" type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" />
      </div>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Materials/${Material.images[1]}`} />
        <input name='third' id="2" onChange={HandleImages} type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" />
      </div>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Materials/${Material.images[2]}`} />
        <input id="3" onChange={HandleImages} name="fourth" type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" />
      </div>
    </>
  )}
</section>
  <form onSubmit={handleSubmit} className="space-y-6">




    <div className="flex flex-col space-y-2">
      <label htmlFor="name" className="text-sm font-semibold text-gray-700">Name:</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Name Of Material"defaultValue={Material.name}

        className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none shadow-sm"
      />
    </div>

    <div className="flex flex-col space-y-2">
      <label htmlFor="description" className="text-sm font-semibold text-gray-700">Description:</label>
      <textarea
        id="description"
        name="description"
        placeholder="Describe The Material"
        className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none shadow-sm"
        rows="4"
        defaultValue={Material.description}
      ></textarea>
    </div>

    <div className="flex flex-col space-y-2">
      <label className="text-sm font-semibold text-gray-700">Category:</label>
      <Select
        className="outline-none"
        options={options}
        name="materialcategory"
      />
    </div>

    <section className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="qty" className="text-sm font-semibold text-gray-700">Quantity:</label>
        <input
          id="qty"
          name="qty"
          type="number"
        defaultValue={Material.qty}

          placeholder="Quantity"
          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none shadow-sm"
        />
      </div>

      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="price" className="text-sm font-semibold text-gray-700">Price:</label>
        <input
          id="price"
          name="price"
          type="number"
          placeholder="Price"
        defaultValue={Material.price}
          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none shadow-sm"
        />
      </div>
      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="price" className="text-sm font-semibold text-gray-700">weight:</label>
        <input
          id="weight"
          name="weight"
          type="number"
          placeholder="weight"
        defaultValue={Material.weight}
          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none shadow-sm"
        />
      </div>

      <div className="flex-1 flex flex-col space-y-2">
        <label htmlFor="discount" className="text-sm font-semibold text-gray-700">Discount:</label>
        <input
          id="discount"
          name="discount"
          type="number"
          placeholder="Discount"
        defaultValue={Material.discount}

          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-600 focus:border-red-600 outline-none shadow-sm"
          />
      </div>
    </section>

    

    <button
      type="submit"
      className="w-full bg-red-600 text-white py-3 px-6 rounded-md shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition duration-300"
      >
      Submit
    </button>
  </form>
      </>
:''}
</div>

  );
}
