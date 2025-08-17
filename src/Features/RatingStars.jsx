import { FaRegStar } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

export const GetRatingStarts = (rating) => {
  if (rating >= 0 && rating <= 20) {
    return (
      <div className="flex items-center space-x-2 text-yellow-500">
        <FaStar />
        <FaRegStar />
        <FaRegStar />
        <FaRegStar />
        <FaRegStar />
      </div>
    );
  } else if (rating > 20 && rating <= 30) {
    return (
      <div className="flex items-center space-x-2">
        <FaStar />
        <FaStar />
        <FaRegStar />
        <FaRegStar />
        <FaRegStar />
      </div>
    );
  } else if (rating > 30 && rating <= 50) {
    return (
      <div className="flex items-center space-x-2 text-yellow-500">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
        <FaRegStar />
      </div>
    );
  } else if (rating > 50 && rating <= 70) {
    return (
      <div className="flex items-center space-x-2 text-yellow-500">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStar />
      </div>
    );
  } else {
    return (
      <div className="flex items-center space-x-2 text-yellow-500 m-2">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
      </div>
    );
  }
};
