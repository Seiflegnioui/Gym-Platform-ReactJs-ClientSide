import React, { useEffect, useState } from 'react';
import { FiActivity, FiZap, FiBox, FiShield } from 'react-icons/fi'; // Import icons
import { FaListUl } from "react-icons/fa";
import axiosClient from '../../../api/axiosClient';

export default function Aside({cb}) {
 
  const [categories,setCategories] = useState([])
  const myAxios = axiosClient()

  useEffect(()=>{
  const getCategories = async()=>{
  try {
    const {data} = await myAxios.get('materialcategory')
    setCategories(data)
  } catch (error) {
    console.log(error)
  }
  }
  getCategories()
  },[])

  return (
    <div className="p-4">
      <div className="text-1xl font-bold mb-6 flex items-center space-x-3">
        <FaListUl/>
        <p>

        Filter Bar
        </p>
        </div>
      <ul className="space-y-4">
        {categories && categories.map((category) => (
          <li key={category.name} className="hover:bg-blue-100 transition-colors duration-200 rounded-lg">
            <button onClick={()=>{cb(category._id);console.log(category._id)}}  className="w-full flex items-center text-left p-3 text-gray-700 hover:text-blue-500">
              <i class={category.icon} className="mr-3"></i>
              <span className="text-lg">{category.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
