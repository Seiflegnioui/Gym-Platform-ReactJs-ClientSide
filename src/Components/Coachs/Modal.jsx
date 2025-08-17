import React, { useState, useRef, useEffect } from 'react';
import { FaTimes, FaPlus } from 'react-icons/fa';
import axiosClient from '../../api/axiosClient';
import {BarLoader} from 'react-spinners'
export default function Modal({ isOpen, onClose,OptimisticPost }) {
  const myAxios = axiosClient();
  const [fileName, setFileName] = useState('');
  const [filePreviews, setFilePreviews] = useState([]); 
  const fileInputRef = useRef(null);
  const [Loading,setLoading]=useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    const formData = new FormData(e.target);
    try {
      const { data } = await myAxios.post('/post/new', formData);
      console.log('Post success:', data); 
      OptimisticPost(data)
    } catch (error) {
      console.error('Post error:', error); 
    }finally{
      setLoading(false)

    }
    onClose();

  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFileName(files.length > 0 ? files[0].name : '');

    const previews = files.map(file => {
      const url = URL.createObjectURL(file);
      console.log('File preview URL:', url); 
      return { url, type: file.type };
    });
    setFilePreviews(previews);
  };

  const handleCustomFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  useEffect(() => {
    return () => {
      filePreviews.forEach(preview => URL.revokeObjectURL(preview.url));
    };
  }, [filePreviews]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
    <div className="fixed inset-0 bg-black opacity-40" onClick={onClose}></div>
    <div className="bg-white rounded-lg shadow-md w-full max-w-lg p-6 relative border border-gray-200 overflow-hidden">
  
      {Loading ? (
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <p className="text-lg font-medium text-gray-700">Posting...</p>
          <div className="w-40">
            <BarLoader color="#3b82f6" width="100%" />
          </div>
        </div>
      ) : (
        <>
          <button
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
            onClick={onClose}
          >
            <FaTimes size={24} />
          </button>
          <h2 className="text-xl font-semibold mb-6">Create New Post</h2>
          <form onSubmit={handleSubmit} className="max-h-[80vh] overflow-auto">
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" htmlFor="title">
                Title
              </label>
              <input
                id="title"
                type="text"
                name="title"
                className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                placeholder="What's on your mind?"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" htmlFor="content">
                Content
              </label>
              <textarea
                id="content"
                name="content"
                className="w-full border border-gray-300 rounded-lg p-3 text-gray-800"
                rows="4"
                placeholder="Write something..."
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2" htmlFor="file" />
              <div
                className="flex items-center border border-gray-300 rounded-lg p-3 cursor-pointer"
                onClick={handleCustomFileClick} // Trigger file input click
              >
                <input
                  id="file"
                  type="file"
                  name="documents"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  multiple
                />
                <FaPlus size={24} className="text-blue-500 mr-2" />
                <span className="text-gray-700">
                  {fileName || 'Upload File'}
                </span>
              </div>
              {filePreviews.length > 0 && (
                <div className="mt-4 w-full h-full flex flex-wrap gap-2">
                  {filePreviews.map((preview, index) => (
                    <div
                      key={index}
                      className="w-32 h-32 flex items-center justify-center overflow-hidden"
                    >
                      {preview.type.startsWith('image/') ? (
                        <img
                          src={preview.url}
                          alt="Preview"
                          className="w-full h-full object-cover rounded-lg border border-gray-300"
                        />
                      ) : preview.type.startsWith('video/') ? (
                        <video
                          src={preview.url}
                          controls
                          className="w-80 h-full object-cover rounded-lg border border-gray-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                          <span>Unsupported File</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition duration-200"
              >
                Post
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  </div>
  
  );
}
