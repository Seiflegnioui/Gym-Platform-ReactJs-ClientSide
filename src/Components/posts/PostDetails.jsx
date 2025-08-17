import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Comments from './Comments';
import axiosClient from '../../api/axiosClient';
import { formatDistanceToNow } from "date-fns";
import ShowImage from "../Coachs/ShowImage";

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  const myAxios = axiosClient();

  useEffect(() => {
    const getMyPost = async () => {
      try {
        const { data } = await myAxios.get(`/post/${id}`);
        setPost(data);
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    getMyPost();
  }, [id]);

  if (loading) {
    return <div className="text-center my-4">Loading...</div>;
  }

  if (!post) {
    return <div className="text-center my-4">Post not found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6 bg-white flex space-x-6">
              {selectedImage && <ShowImage image={selectedImage} close={setSelectedImage} />}

      <div className="w-3/5">
        <div className="flex items-center mb-4">
          <img
            src={`http://localhost:8000/coachs/${post.user.image}`}
            alt={post.user.name}
            className="w-12 h-12 rounded-full mr-4"
          />
          <div>
            <h2 className="text-xl font-semibold">{post.user.name}</h2>
            <small className="font-medium text-xs text-gray-800">it's been {formatDistanceToNow(new Date(post.createdAt))}</small>
            </div>
        </div>

        <h1 className="text-2xl font-bold mb-4">{post.title}</h1>
        <p className="text-gray-700 mb-4">{post.content}</p>

        {post.documents && post.documents.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {post.documents.map((document, index) => {
              const fileType = document.split('.').pop();
              const isImage = ['jpg', 'jpeg', 'png', 'gif'].includes(fileType);
              const isVideo = ['mp4', 'mov', 'avi'].includes(fileType);

              return (
                <div key={index} className="overflow-hidden rounded-lg border border-gray-200">
                  {isImage ? (
                    <img
                    onClick={() => { setSelectedImage(document); console.log('Image selected:', document); }}
                      src={`http://localhost:8000/posts/${document}`}
                      alt={`Post document ${index + 1}`}
                      className="w-full h-48 object-cover cursor-pointer"
                    />
                  ) : isVideo ? (
                    <video controls className="w-full h-48 object-cover">
                      <source src={`http://localhost:8000/posts/${document}`} />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <div className="flex items-center justify-center h-48 bg-gray-100">
                      <span className="text-gray-500">Unsupported file type</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="w-1/2 right-0 top-30 h-screen p-4">
      <p className='font-bold text-[20px]'>Comments</p>
        <Comments id={id} />
      </div>
    </div>
  );
}
