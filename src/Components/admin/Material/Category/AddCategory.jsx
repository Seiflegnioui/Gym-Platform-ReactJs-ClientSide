import React, { useState } from 'react'
import axiosClient from '../../../../api/axiosClient'
import { useAppContext } from '../../../../api/AppContext';
import { useNavigate } from 'react-router-dom';

export default function AddCategory() {
    const myAxios = axiosClient()
const { SupModalData,setCatModalData,CatModalData } = useAppContext();
    const navigate=useNavigate()


    const [data, setData] = useState({ name: '', description: '',icon:'' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setData(prevData => ({ ...prevData, [name]: value }))
    }

    const PostCategory = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            await myAxios.post('/materialcategory', data)
            setCatModalData({name:data.name,operation:'added'})
            navigate('/material/categories')
            setData({ name: '', description: '',icon:'' })
        } catch (err) {
            setError('Failed to add category')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg m-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Add New Category</h2>
            <form onSubmit={PostCategory} className="space-y-4">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={data.name}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        required
                    />
                </div>
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={data.description}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        rows="4"
                        placeholder="Enter a brief description of the category"
                    />
                </div>
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Icon </label>
                    <input
                        type="text"
                        id="icon"
                        name="icon"
                        value={data.icon}
                        onChange={handleChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        required
                    />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button
                    type="submit"
                    className={`w-full px-4 py-2 bg-red-700 text-white font-semibold rounded-lg shadow-md hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={loading}
                >
                    {loading ? 'Adding...' : 'Add Category'}
                </button>
            </form>
        </div>
    )
}
