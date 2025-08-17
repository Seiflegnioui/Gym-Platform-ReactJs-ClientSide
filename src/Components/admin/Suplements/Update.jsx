import React, { useEffect, useState } from "react";
import Select from "react-select";
import axiosClient from "../../../api/axiosClient";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../../../api/AppContext";
import { FaPlusCircle } from "react-icons/fa";
import { MdEdit, MdDeleteOutline } from "react-icons/md";


export const options = [
  { value: "Creatine", label: "Creatine" },
  { value: "Protein Way", label: "Protein Way" },
  { value: "Weight Gainer", label: "Weight Gainer" },
  { value: "Amino Acid", label: "Amino Acid" },
];
export default function Add() {
  const [Supplement, setSupplement] = useState({});
  const [Images, setImages] = useState(null);
  const [ImagesOrder, setImagesOrder] = useState([]);
  const [ImagesToEdit, setImagesToEdit] = useState(null);
  const { id } = useParams();
  const navigate=useNavigate()
  const myAxios = axiosClient()
  const { SupModalData,setSupModalData,setActive } = useAppContext();

  const GetSupplement = async () => {
    try {
      const { data } = await myAxios.get(`/suplements/edit/${id}`);
      console.log();
      setSupplement(data);
      setImages(data.images);
    } catch (error) {}
  };

  
  useEffect(()=>{
    setActive('/suplements')
    GetSupplement();
  },[])

  const HandleImages = (e) => {
    setImagesToEdit(prev => ({
        ...prev,
        [e.target.name]: e.target.files[0]
    }));

    const newOrder = parseInt(e.target.id);

    setImagesOrder(prevState => {
        let updatedOrder = [...prevState];

        if (prevState.includes(newOrder)) {
            updatedOrder = prevState.filter(item => item !== newOrder);
        }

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
    data.append('g_rating', Supplement.g_rating);

    
    try {
      console.log(...data.entries())
      await myAxios.put(`/suplements/${id}`, data);
      setSupModalData({ name: data.get('name'), operation: 'updated' });
      navigate('/suplements');
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className="p-8 bg-gradient-to-r bg-white rounded-lg shadow-lg max-w-3xl mx-auto m-4"  style={{ fontFamily: "poppins" }}>
      {Supplement? 
      <>
  <h2 className="text-3xl font-extrabold  mb-6 border-b-4 border-red-800 pb-2 flex items-center space-x-4"><FaPlusCircle className='mr-4'/> Edit {Supplement.name}</h2>
<section className="flex items-center space-x-4 w-full justify-center flex-wrap" >
  {Images && (
    <>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Supplements/${Supplement.image}`} />
        <input name="first" id="0" type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" onChange={HandleImages} />
      </div>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Supplements/${Images[0]}`} />
        <input id="1" onChange={HandleImages} name="second" type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" />
      </div>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Supplements/${Supplement.images[1]}`} />
        <input name='third' id="2" onChange={HandleImages} type="file" className="absolute opacity-0 w-full h-full top-0 left-0 cursor-pointer" />
      </div>
      <div className="relative border border-blue-950 rounded-md w-[150px] h-44 flex items-center justify-center overflow-hidden">
        <MdEdit className="absolute top-2 right-2 text-[18px] text-white bg-black rounded-full p-1 cursor-pointer" />
        <img className="w-full h-full object-cover" src={`http://localhost:8000/Supplements/${Supplement.images[2]}`} />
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
        placeholder="Name Of Supplement"defaultValue={Supplement.name}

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
        defaultValue={Supplement.description}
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
        defaultValue={Supplement.qty}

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
        defaultValue={Supplement.price}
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
        defaultValue={Supplement.discount}

          className="w-full border border-gray-300 rounded-md py-3 px-4 bg-white placeholder-gray-500 focus:ring-2 focus:ring-red-800 focus:border-red-800 outline-none shadow-sm"
          />
      </div>
    </section>

    

    <button
      type="submit"
      className="w-full bg-red-800 text-white py-3 px-6 rounded-md shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring--500 focus:ring-opacity-50 transition duration-300"
      >
      Submit
    </button>
  </form>
      </>
:''}
</div>

  );
}
