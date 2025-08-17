import React, { useEffect, useState } from "react";
import axiosClient from "../../../api/axiosClient";
import { useAppContext } from "../../../api/AppContext";
import { HashLoader } from "react-spinners";
import { FaStar } from "react-icons/fa";
import Pagination from "../../admin/Suplements/Pagination";
import { Link } from "react-router-dom";
import { GetRatingStarts } from "../../../Features/RatingStars";
import { GiMuscleFat } from "react-icons/gi";
import Aside from "./Aside";

export default function Index() {
  const [supplements, setSupplements] = useState([]);
  const [FilteredSupplements, setFilteredSupplements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [Count, setCount] = useState(0);
  const [ImageOnHover, setImageOnHover] = useState({ path: null, id: null });
  const { CurrentPage } = useAppContext();
  const myAxios = axiosClient();

  const changeImage = (path, id) => {
    setImageOnHover({ path, id });
  };

  useEffect(() => {
    const getSupplements = async () => {
      try {
        const { data } = await myAxios.get(`/suplements?page=${CurrentPage}`);
        setSupplements(data.supplements);
        setFilteredSupplements(data.supplements);
        setCount(data.count);
        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch supplements:", error);
        setLoading(false);
      }
    };

    getSupplements();
  }, [CurrentPage]);

  return (
    <section className="flex z-0">
      <aside className="fixed left-0 mt-16 h-96 w-72 bg-white border-r z-0 border-gray-100 shadow-md">
       
      <Aside cb={(category)=>{
        setFilteredSupplements(supplements.filter((sup)=> sup.sup_category === category.name))
      }} />      </aside>
      <section className="ml-64 flex-col justify-center items-center p-4 ">
      <div className="text-black flex items-center font-bold text-2xl mx-14 space-x-2">
          <GiMuscleFat />
          <p>Supplements</p>
        </div>
        <div className="flex flex-wrap justify-center">
          {loading ? (
            <div className="h-96 w-[1000px] flex items-center justify-center mb-12">
              <div className="flex flex-col items-center justify-center text-red-800">
                <HashLoader />
              </div>
            </div>
          ) : FilteredSupplements.length === 0 ? (
            <div className="text-center text-gray-600 my-12 w-full">
              <p>No Supplements available</p>
            </div>
          ) : (
            FilteredSupplements.map((sup) => {
              const {
                _id,
                name,
                description,
                image,
                images,
                price,
                qty,
                discount,
                g_rating,
                sup_category,
              } = sup;

              return (
                <Link
                  to={`/supplement/${_id}`}
                  key={_id}
                  className="relative border rounded-lg m-6 flex flex-col justify-between max-w-[400px] w-[400px] h-[490px] max-h-[500px] shadow-md bg-white p-4"
                >
                  {/* Price Badge */}
                  <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 z-40 text-white bg-black px-4 py-2 rounded-full w-14 h-14 flex-col items-center justify-center">
                    <p className="text-[12px] font-bold">{price}</p>
                    <p className="text-[12px] font-bold">MAD </p>
                  </div>

                  {/* Image Container */}
                  <div
                    onMouseOver={() => changeImage(images[0], _id)}
                    onMouseLeave={() => changeImage(null, null)}
                    className="relative w-full h-[280px] overflow-hidden mb-4"
                  >
                    <img
                      src={`http://localhost:8000/Supplements/${image}`}
                      alt={name}
                      className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
                        ImageOnHover.id === _id && ImageOnHover.path
                          ? "opacity-0"
                          : "opacity-100"
                      }`}
                    />
                    {ImageOnHover.id === _id && ImageOnHover.path && (
                      <img
                        src={`http://localhost:8000/Supplements/${ImageOnHover.path}`}
                        alt={`${name} hover`}
                        className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out opacity-100"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col items-center space-y-2">
                    <h1 className="font-medium text-[20px] text-center">
                      {name}
                    </h1>
                    <p className="text-center text-[14px] font-medium">
                      {sup_category}
                    </p>
                    <p className="text-[14px] text-center">
                      {description.length > 80
                        ? `${description.substring(0, 80)}...`
                        : description}
                    </p>
                    {GetRatingStarts(g_rating)}
                    <p className="font-bold text-center text-[18px]">
                      {discount}%
                    </p>
                    <p className="text-red-500 font-mono text-center">
                      {qty} Piece On Stock
                    </p>
                    <button className="bg-black text-white rounded-full text-sm px-6 py-2 mt-4">
                      Show The Supplement
                    </button>
                  </div>
                </Link>
              );
            })
          )}
        </div>
        <Pagination count={Count} />
      </section>
    </section>
  );
}
