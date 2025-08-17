import React, { useEffect, useState } from 'react';
import axiosClient from '../../../api/axiosClient';
import { useAppContext } from '../../../api/AppContext';
import { HashLoader } from 'react-spinners';
import { FaStar } from 'react-icons/fa';
import Pagination from '../../admin/Suplements/Pagination';
import { Link } from 'react-router-dom';
import { GetRatingStarts } from '../../../Features/RatingStars';
import { CgGym } from "react-icons/cg";
import Aside from './Aside';

export default function Index() {
  const [Material, setMaterial] = useState([]);
  const [FilteredMaterial, setFilteredMaterial] = useState([]);
  const [loading, setLoading] = useState(true);
  const [Count, setCount] = useState(0);
  const [ImageOnHover, setImageOnHover] = useState({ path: null, id: null });
  const { CurrentPage } = useAppContext();
  const [CategoryToFilter,setCategoryToFilter] = useState("")
  const myAxios = axiosClient();

  const changeImage = (path, id) => {
    setImageOnHover({ path, id });
  }

  useEffect(() => {
    const getMaterial = async () => {
      try {
        const { data } = await myAxios.get(`/material?page=${CurrentPage}`);
        setMaterial(data.materials);
        setFilteredMaterial(data.materials);
        setCount(data.count);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch Material:', error);
        setLoading(false);
      }
    };

    getMaterial();
  }, [CurrentPage]);

  return (
    <section className="flex z-0">
    <aside className="fixed left-0 mt-16 h-96 w-72 border-r z-0 border-gray-100 shadow-md ">
    
      <Aside cb={(category)=>{
        const dt = Material.filter((mat)=>mat.materialcategory[0]._id === category)
        setFilteredMaterial(dt)
      }} />
    </aside>
    <section className="flex-col ml-64  justify-center items-center p-4">
    <div className="text-black flex items-center font-bold text-2xl mx-14 space-x-2 ">
        <CgGym/>
        <p>Materials</p></div>
      <div className="flex flex-wrap justify-center">
        {loading ? (
          <div className="h-96 w-[1000px] flex items-center justify-center mb-12">
            <div className="flex flex-col items-center justify-center text-red-700">
              <HashLoader />
            </div>
          </div>
        ) : FilteredMaterial.length === 0 ? (
          <div className="text-center text-gray-600 my-12 w-full">
            <p>No Material available</p>
          </div>
        ) : (
          FilteredMaterial.map((mat) => {
            const {
              _id,
              name,
              description,
              image,
              images,
              price,
              weight,
              qty,
              discount,
              g_rating,
              materialcategory,
            } = mat;

            const categoryName = materialcategory && typeof materialcategory === 'object' ? materialcategory.name : materialcategory;

            return (
              <Link
                to={`/material/${_id}`}
                key={_id}
                className="relative border rounded-lg m-6 flex flex-col justify-between max-w-[400px] w-[400px] h-[490px] max-h-[500px] shadow-md bg-white p-4"
              >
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
                    src={`http://localhost:8000/Material/${image}`}
                    alt={name}
                    className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${ImageOnHover.id === _id && ImageOnHover.path ? 'opacity-0' : 'opacity-100'}`}
                  />
                  {ImageOnHover.id === _id && ImageOnHover.path && (
                    <img
                      src={`http://localhost:8000/Material/${ImageOnHover.path}`}
                      alt={`${name} hover`}
                      className="absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out opacity-100"
                    />
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-col items-center space-y-2">
                  <h1 className="font-medium text-[20px] text-center">{name}</h1>
                  <p className="text-center text-[14px] font-medium">{categoryName}</p>
                  <p className="text-[14px] text-center">
                    {description.length > 80 ? `${description.substring(0, 80)}...` : description}
                  </p>
                  {GetRatingStarts(g_rating)}
                  <p className="font-bold text-center text-[18px]">{discount}%</p>
                  <p className="text-red-500 font-mono text-center">{qty} Piece On Stock</p>
                  <button className="bg-black text-white rounded-full text-sm px-6 py-2 mt-4">Show The Material</button>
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
