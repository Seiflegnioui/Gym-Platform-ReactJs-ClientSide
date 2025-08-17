import React, { useEffect } from 'react'
import { IoCheckmarkCircle } from "react-icons/io5";
import { useAppContext } from '../../api/AppContext';

export default function MaterialModal() {
    const { MaterialModalData,setMaterialModalData } = useAppContext();
    useEffect(()=>{
        setTimeout(()=>{
            setMaterialModalData(null)
        },3000)
    },[])

  return (
    <div className="fixed bg-red-100 border border-red-800 border-solid p-3 rounded-md font-medium flex items-center space-x-3">
    <IoCheckmarkCircle className="text-red-700 text-2xl"/>
    <p>
    {MaterialModalData.name} was{CatModalData.operation} succesfully !

    </p>
    </div>
  )
}
