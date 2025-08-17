import React from 'react';
import { FiActivity, FiZap, FiBox, FiShield } from 'react-icons/fi'; // Import icons
import { FaListUl } from "react-icons/fa";

export default function Aside({cb}) {
  const categories = [
    { name:  'Amino Acid', icon: <FiActivity className="h-5 w-5" /> },
    { name:  'Protein Way', icon: <FiZap className="h-5 w-5" /> },
    { name: "Creatine", icon: <FiBox className="h-5 w-5" /> },
    { name: 'Weight Gainer', icon: <FiShield className="h-5 w-5" /> },
  ];

  return (
    <div className="p-4">
      <div className="text-1xl font-bold mb-6 flex items-center space-x-3">
        <FaListUl/>
        <p>

        Filter Bar
        </p>
        </div>
      <ul className="space-y-4">
        {categories.map((category) => (
          <li key={category.name} className="hover:bg-blue-100 transition-colors duration-200 rounded-lg">
            <button onClick={()=>{cb(category);console.log(category)}}  className="w-full flex items-center text-left p-3 text-gray-700 hover:text-blue-500">
            <span className="mr-3">{category.icon}</span>
              <span className="text-lg">{category.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
