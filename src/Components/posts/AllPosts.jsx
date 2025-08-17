import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";
import axiosClient from "../../api/axiosClient";
import { BarLoader } from 'react-spinners';
import ShowImage from "../Coachs/ShowImage";
import { formatDistanceToNow } from "date-fns";
import { FaCommentDots, FaThumbsUp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaRegHeart,FaHeart } from "react-icons/fa6";
import { useAppContext } from "../../api/AppContext";

export default function AllPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [likesArray, setLikesArray] = useState([]);
  const {CurrentUser} = useAppContext()

  const { ref: containerRef, inView: containerInView } = useInView({
    triggerOnce: false,
  });

  const myAxios = axiosClient();

  const likePost = async (id) => {
    setLikesArray((prevLikes) => {
      const updatedLikes = prevLikes.map((postLike) =>
        postLike.post === id
          ? { ...postLike, likes: postLike.likes + 1 }
          : postLike
      );
      return updatedLikes;
    });

    try {
      await myAxios.put(`/post/like/${id}`);
    } catch (error) {
      setLikesArray((prevLikes) => {
        const updatedLikes = prevLikes.map((postLike) =>
          postLike.post === id
            ? { ...postLike, likes: postLike.likes - 1 }
            : postLike
        );
        return updatedLikes;
      });
      console.error("Error liking the post:", error);
    }
  };

  const showLike = (id) => {
    const postLike = likesArray.find((like) => like.post === id);
    return postLike ? <span>{postLike.likes}</span> : <span>0</span>;
  };
  

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);

      try {
        const { data } = await myAxios.get(`/post/pagination?page=${page}`);
        const newPosts = data.posts;

        let likes = [];
        newPosts.forEach((post) => {
          likes = [...likes, { post: post._id, likes: post.likes.length }];
        });
        setLikesArray((prevLikes) => [...prevLikes, ...likes]);

        if (data.total > posts.length + newPosts.length) {
          setHasMore(true);
        } else {
          setHasMore(false);
        }

        setPosts((prev) => [...prev, ...newPosts]);
      } catch (error) {
        console.error("Error loading posts:", error);
      }

      setLoading(false);
    };

    if (hasMore) {
      loadPosts();
    }
  }, [page]);

  useEffect(() => {
    if (containerInView && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  }, [containerInView, hasMore, loading]);

  return (
    <div>
      {posts.length !== 0 ? (
        <div className="min-h-screen bg-gray-100 p-4">
          {selectedImage && <ShowImage image={selectedImage} close={setSelectedImage} />}
          <div className="max-w-2xl mx-auto space-y-6">
            {posts.map((post) => (
              <div key={post._id} className="bg-white shadow-md rounded-lg p-4 mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={`http://localhost:8000/coachs/${post.user[0].image}`}
                    alt="User"
                    className="w-10 h-10 rounded-full object-cover cursor-pointer"
                  />
                  <div className='flex flex-col'>
                    <span className="font-medium text-gray-800">{post.user[0].name}</span>
                    <small className="font-medium text-xs text-gray-800">{formatDistanceToNow(new Date(post.createdAt))}</small>
                  </div>
                </div>
                <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                <Link to={`/post/${post._id}`} className="text-gray-700 mb-4">{post.content}</Link>
                {post.documents && post.documents.length > 0 && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {post.documents.slice(0, 3).map((document, index) => {
                      const fileType = document.split('.').pop();
                      const isImage = ['jpg', 'jpeg', 'png', 'gif'].includes(fileType);                      
                      return(
                      <div key={index} className="overflow-hidden rounded-lg">
                        {isImage ? (
                          <img
                            onClick={() => setSelectedImage(document)}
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
                          <span className="text-gray-500">Unsupported file type</span>
                        )}
                      </div>
                    )})}
                    {post.documents.length > 3 && (
                      <Link to={`/post/${post._id}`} className="relative overflow-hidden rounded-lg">
                        <img
                          src={`http://localhost:8000/posts/${post.documents[3]}`}
                          alt="Post document"
                          className="w-full object-cover h-48 cursor-pointer"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white text-2xl font-bold">
                          +{post.documents.length - 3}
                        </div>
                      </Link>
                    )}
                  </div>
                )}
                <div className="flex justify-between items-center text-gray-600">
                  <div className="flex items-center space-x-2">
                    <button onClick={() => likePost(post._id)} className="flex items-center space-x-1 text-blue-500 hover:text-blue-700">
                      {CurrentUser && post.likes.includes({_id:CurrentUser.user[0]._id,name:CurrentUser.user[0].name})?
                      <FaHeart/>
                    :
                      <FaRegHeart />
                    }
                      {showLike(post._id)}
                    </button>
                    <button className="flex items-center space-x-1 text-blue-500 hover:text-blue-700">
                      <FaCommentDots />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>No Posts</p>
      )}
  
      {loading && (
        <div className="text-center my-4">
          <BarLoader />
        </div>
      )}
  
      {!loading && hasMore && (
        <div ref={containerRef}>
          <BarLoader />
        </div>
      )}
  
      {!hasMore && !loading && posts.length !== 0 && <p>No More Posts ...</p>}
    </div>
  );
  
}
