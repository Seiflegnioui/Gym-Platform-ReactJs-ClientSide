import React, { useEffect, useState } from 'react';
import { FaThumbsUp, FaCommentDots, FaPlus } from 'react-icons/fa';
import Modal from './Modal';
import axiosClient from '../../api/axiosClient';
import { formatDistanceToNow } from "date-fns";
import ShowImage from './ShowImage';
import { useAppContext } from '../../api/AppContext';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [posts, setPosts] = useState([]);
  const [FiltredPosts, setFiltredPosts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const { CurrentUser } = useAppContext();
  const myAxios = axiosClient();

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  
  const handleAddPost = (newPost) => {
    console.log('New Post:', newPost);
  };

  useEffect(() => {
    myAxios.get('/post/mine')
      .then((response) => {
        setPosts(response.data);
        setFiltredPosts(response.data);
      })
      .catch((error) => {
        console.error('Error fetching posts:', error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      {selectedImage && <ShowImage image={selectedImage} close={setSelectedImage} />}

        <h1 className="text-2xl font-bold mb-6">{CurrentUser && `Welcome Coach ${CurrentUser.data.user[0].name}`}</h1>
      <div className="max-w-2xl mx-auto">
        
        <div className="space-y-6">
          {FiltredPosts.map((post) => (
            <div key={post.id} className="bg-white shadow-lg rounded-lg p-4 transition-transform transform hover:scale-105">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={`http://localhost:8000/coachs/${CurrentUser.data.user[0].image}`} 
                  alt="User" 
                  className="w-10 h-10 rounded-full object-cover cursor-pointer border-2 border-gray-300"
                />
                <div className='flex flex-col'>
                  <span className="font-medium text-gray-800">{CurrentUser.data.user[0].name}</span>
                  <small className="font-medium text-xs text-gray-600">{formatDistanceToNow(new Date(post.createdAt))} ago</small>
                </div>
              </div>

              <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
              <Link to={`/coach/post/${post._id}`} className="text-gray-700 mb-4">{post.content}</Link>

              {post.documents && post.documents.length > 0 && (
                <div className={`grid ${post.documents.length === 1 ? 'grid-cols-1' : 'grid-cols-2'} gap-4 mb-4`}>
                  {post.documents.slice(0, 4).map((document, index) => {
                    const fileType = document.split('.').pop();
                    const isImage = ['jpg', 'jpeg', 'png', 'gif'].includes(fileType);
                    const isVideo = ['mp4', 'mov', 'avi'].includes(fileType);

                    return (
                      <div key={index} className="overflow-hidden rounded-lg transition-transform transform hover:scale-105">
                        {isImage ? (
                          <img 
                            onClick={() => { setSelectedImage(document); console.log('Image selected:', document); }}
                            src={`http://localhost:8000/posts/${document}`}
                            alt={`Post document ${index + 1}`}
                            className="w-full h-full object-cover cursor-pointer"
                          />
                        ) : isVideo ? (
                          <video controls className="w-full h-full object-cover">
                            <source src={`http://localhost:8000/posts/${document}`} />
                            Your browser does not support the video tag.
                          </video>
                        ) : (
                          <span className="text-gray-500">Unsupported file type</span>
                        )}
                      </div>
                    );
                  })}
                  {post.documents.length > 4 && (
                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={`http://localhost:8000/posts/${post.documents[3]}`}
                        alt="Post document"
                        className="w-full object-cover h-48 cursor-pointer"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-2xl font-bold">
                        +{post.documents.length - 3}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex justify-between items-center text-gray-600">
                <div className="flex items-center space-x-4">
                  <button className="flex items-center space-x-1 text-blue-500 hover:text-blue-700 transition-colors duration-200">
                    <FaThumbsUp className="transition-transform transform hover:scale-110" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-1 text-blue-500 hover:text-blue-700 transition-colors duration-200">
                    <FaCommentDots className="transition-transform transform hover:scale-110" />
                    <span>{post.comments}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="fixed bottom-4 right-4">
          <button 
            className="bg-blue-500 text-white p-4 rounded-full shadow-lg hover:bg-blue-600 transition duration-300"
            onClick={handleOpenModal}
          >
            <FaPlus size={24} />
          </button>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        OptimisticPost={(item) => {
          FiltredPosts.push(item);
        }}
        onClose={handleCloseModal}
        onSubmit={handleAddPost}
      />
    </div>
  );
}
