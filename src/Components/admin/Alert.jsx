import React from 'react'
import { CiCircleAlert } from "react-icons/ci";
import { useAppContext } from '../../api/AppContext';
import axiosClient from '../../api/axiosClient';

export default function Alert({subject}) {
    const {setShowDeleteAlert,ShowDeleteAlert,setRender,Render ,setSupModalData,setMaterialModalData,
        setCatModalData,}=useAppContext()
    const myAxios = axiosClient()
    const DeleteSubject = async () => {
        try {
          let response;
          let operation = 'deleted'
          switch (ShowDeleteAlert.subject) {
            case 'supplement':
              response=await myAxios.delete(`/suplements/${ShowDeleteAlert.id}`);
              setShowDeleteAlert(null);
              setSupModalData({name:response.data.name,operation})
              setRender(!Render)
              break;
            case 'Category':
              response=await myAxios.delete(`/materialcategory/${ShowDeleteAlert.id}`);
              setShowDeleteAlert(null);
              setCatModalData({name:response.data.name,operation})
              setRender(!Render)
            case 'material':
              response=await myAxios.delete(`/material/${ShowDeleteAlert.id}`);
              setShowDeleteAlert(null);
              setMaterialModalData({name:response.data.name,operation})
              setRender(!Render)
            default:
              break;
          }
        } catch (error) {
          console.error('Error deleting subject:', error);
        }
      };

  return (
    <div className='flex justify-center w-full items-center fixed h-full z-50 bg-black bg-opacity-60'>
      <section className='bg-white border border-gray-300 rounded-xl flex flex-col items-center justify-center w-[350px] p-6'>
        <CiCircleAlert className='text-[130px] text-red-500 mb-4' />
        <h2 className='text-xl font-semibold mb-4'>Are You Sure?</h2>
        <p className='text-gray-700 mb-6'>Do you really want to delete {subject}? This action cannot be undone.</p>
        <div className='flex space-x-4'>
          <button 
          onClick={DeleteSubject}
          className='bg-red-500 text-white px-6 py-2 rounded-md shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50'>
            Yes, I am sure!
          </button>
          <button
          onClick={()=>{setShowDeleteAlert(null)}}
           className='bg-red-500 text-white px-6 py-2 rounded-md shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50'>
            No, I am not!
          </button>
        </div>
        </section>
    </div>
  )
}
