import React, { useEffect, useState } from "react";
import { useAppContext } from "../../api/AppContext";
import axiosClient from "../../api/axiosClient";
import { formatDistanceToNow } from "date-fns";
import { FaPaperPlane, FaUserCircle } from "react-icons/fa"; // Importing icons

export default function Comments({ id }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [Render, setRender] = useState(false);
  const myAxios = axiosClient();
  const { CurrentUser } = useAppContext();

  const handleAddComment = async (e) => {
    e.preventDefault();
    try {
      await myAxios.post(`/comment/${id}`, { content: newComment });
      setRender(!Render);
      setNewComment("");
    } catch (error) {}
  };

  useEffect(() => {
    const getComments = async () => {
      try {
        const { data } = await myAxios.get(`/comment/${id}`);
        setComments(data);
      } catch (error) {}
    };
    getComments();
  }, [Render]);

  return (
    <section className="relative h-[600px] flex flex-col">
      <div className="flex-grow overflow-y-auto space-y-3 p-4 pb-16">
        {comments.length ? (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="flex items-start space-x-3 p-4 border-b border-gray-200 hover:bg-gray-100 transition-colors"
            >
              <img
                src={`http://localhost:8000/profiles/${comment.user.image}`}
                alt="User profile"
                className="w-10 h-10 rounded-full object-cover"
              />

              <div className="flex flex-col flex-grow">
                <span className="font-semibold text-sm text-gray-800">
                  {comment.user.name}
                </span>
                <p className="text-gray-700 text-sm">{comment.content}</p>
              </div>

              <span className="ml-auto text-xs text-gray-500">
                {formatDistanceToNow(new Date(comment.createdAt))} ago
              </span>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500">No Comments</div>
        )}
      </div>

      <form
        onSubmit={handleAddComment}
        className="absolute bottom-0  left-0 w-full p-4 bg-white shadow-md border-t border-gray-200 flex items-center space-x-2"
      >
        {CurrentUser ?
          CurrentUser.guard === "coach" ? 
          <div>
            <p>I AM A COACH</p>
          </div>
          : 

          (
            <>
              <div className="flex items-center flex-grow">
                <img src={`http://localhost:8000/profiles/${CurrentUser.user[0]?.image}`} className="text-gray-400 w-8 h-8 rounded-full" />
                
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full p-2 border rounded-lg ml-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="2"
                  placeholder="Add a comment..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
              >
                <FaPaperPlane className="w-5 h-5" /> 
              </button>
            </>
          )
        : (
          <div>
            <p>You must create a user account to comment.</p>
          </div>
        )}
      </form>
    </section>
  );
}
