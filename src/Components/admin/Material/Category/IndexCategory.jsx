import React, { useState, useEffect } from 'react';
import axiosClient from '../../../../api/axiosClient';
import CatModal from '../../../modals/CatModal';
import { useAppContext } from '../../../../api/AppContext';

export default function IndexCategory() {
    const myAxios = axiosClient()
    const {setShowDeleteAlert,Render ,CatModalData}=useAppContext()

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        console.log(CatModalData);
        fetchCategories();
    }, [Render]);

    const fetchCategories = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await myAxios.get('/materialcategory');
            setCategories(response.data);
        } catch (err) {
            setError('Failed to fetch categories');
        } finally {
            setLoading(false);
        }
    };

  

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 m-8 ">
            {CatModalData && 
            <CatModal/>}
            {categories && categories.map((cat) => (
                <div key={cat._id} className="bg-white rounded-lg shadow-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                        <i className={`${cat.icon} text-[50px]`}></i>
                        <div className="flex space-x-2">
                            <button
                                className="border rounded-md border-gray-600 px-3 py-1 flex items-center text-blue-950 font-bold hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                               Edit
                            </button>
                            <button
                            onClick={()=>{setShowDeleteAlert({subject:"Category",id:cat._id})}}
                                className="border rounded-md border-gray-600 px-3 py-1 flex items-center text-red-600 font-bold hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                            >
                                 Delete
                            </button>
                        </div>
                    </div>
                    <h1 className="text-xl font-semibold">{cat.name}</h1>
                    <p className="text-gray-600">{cat.description.substring(0,300)}...</p>
                </div>
            ))}
          
        </div>
    );
}
