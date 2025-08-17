import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "../../../api/AppContext";
import axiosClient from "../../../api/axiosClient";
import { IoSearch } from "react-icons/io5";

import { MdEdit, MdDeleteOutline } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import Select from "react-select";
import { HashLoader } from "react-spinners";
import { options } from "./Add";
import SupModal from "../../modals/SupModel";
import Pagination from "./Pagination";
import { filterByCategory } from "../../../Features/FilterByCategory";

export default function Index() {
  const [supplements, setSupplemnets] = useState([]);
  const [FilterSupplements, setFilterSupplemnets] = useState([]);
  const [CurrentHover, setCurrentHover] = useState(null);
  const [loading, setLoading] = useState(true);
  const [Count, setCount] = useState(null);
  const myAxios = axiosClient();
  const {
    setActive,
    ShowDeleteAlert,
    setShowDeleteAlert,
    Render,
    SupModalData,
    setSupModalData,
    CurrentPage,
  } = useAppContext();
  const { pathname } = useLocation();
  const catOptions = [{ value: null, label: "All" }, ...options];

  useEffect(() => {
    setActive(pathname);
    const getSups = async () => {
      try {
        const { data } = await myAxios.get(`/suplements?page=${CurrentPage}`);
        setSupplemnets(data.supplements);
        setFilterSupplemnets(data.supplements);
        setCount(data.count);
        setLoading(false);
      } catch (error) {}
    };
    getSups();
  }, [Render, CurrentPage]);

  const changeImageOnHover = (id) => {
    const current = supplements.filter((i) => i._id == id);
    setCurrentHover({ id, image: current[0].images[0] });
  };

  const GetValue = (value) => {
    filterByCategory("supplement", supplements, setFilterSupplemnets, value);
  };

  return (
    <div>
      <div className="flex items-center justify-center">
        <h1 className="font-bold m-6 text-[22px] ">Supplements</h1>
        {SupModalData ? <SupModal /> : ""}
        <Link
          className="bg-blue-600 text-white font-medium py-2 px-2 rounded-md ml-auto mr-5"
          to={"/suplements/add"}
        >
          New Supplemets
        </Link>
      </div>
      <div className="border shadow-slate-500 mx-8 ">
        <div className="flex border shadow-slate-400 rounded-sm py-3 bg-white items-center  ">
          <input
            placeholder={`Sreach`}
            className="flex border border-gray-300 h-7 rounded-sm ml-6 w-[300px] px-2"
            type="text"
          />
          <div className="ml-auto mr-10 flex space-x-2">
            <Select
              className="mt-3 outline-red-800"
              options={options}
              name="date"
              placeholder="Date Filter"
            />
            <Select
              className="mt-3 outline-red-800"
              options={catOptions}
              name="sup_category"
              onChange={GetValue}
              placeholder="Category"
            />
          </div>
        </div>
        <div className="flex items-center justify-center space-x-6 flex-wrap bg-white ">
          {loading ? (
            <div className="h-96 flex items-center justify-center mb-12">
              <div className="flex flex-col items-center justify-center text-red-800">
                <HashLoader />
              </div>
            </div>
          ) : FilterSupplements.length === 0 ? (
            <div className="text-center text-gray-600 my-12 h-screen">
              <p>No Supplements available</p>
            </div>
          ) : (
            FilterSupplements.map((sup) => {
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
                <div
                  key={_id}
                  className="border rounded-md m-6 flex-col justify-center space-y-1 max-w-[400px] w-[400px] h-[460px] max-h-[460px] shadow-slate-900 items-center p-4"
                >
                  <div className="absolute z-50 text-yellow-500 flex items-center space-x-2 bg-black px-4 rounded-[6px]">
                    <p>{g_rating}</p> <FaStar />
                  </div>

                  {/* Image Wrapper with Aspect Ratio */}
                  <div
                    className="relative w-full pt-[56.25%] overflow-hidden" // 16:9 aspect ratio
                    onMouseOver={() => changeImageOnHover(_id)}
                    onMouseLeave={() => setCurrentHover(null)}
                  >
                    <img
                      src={`http://localhost:8000/Supplements/${
                        CurrentHover && CurrentHover.id === _id
                          ? CurrentHover.image
                          : image
                      }`}
                      alt={name}
                      className="absolute top-0 left-0 w-full h-full object-cover rounded" // Ensures the image fills the container
                    />
                  </div>

                  {/* Text and Other Details */}
                  <h1 className="font-medium text-[17px]">{name}</h1>
                  <p className="text-[14px]">
                    {description.substring(0, 40)}...
                  </p>
                  <p className="text-red-700 font-bold">MAD {price}</p>
                  <p className="">{sup_category}</p>
                  <p className="font-bold ">{discount}%</p>
                  <p className="text-red-500 font-mono">{qty} Piece On Stock</p>

                  <div className="flex space-x-1">
                    <Link
                      to={`/suplements/update/${_id}`}
                      className="border rounded-[3px] border-gray-600 px-10 flex items-center text-blue-950 font-bold"
                    >
                      <MdEdit className="text-[18px]" />
                      Edit
                    </Link>
                    <button
                      onClick={() =>
                        setShowDeleteAlert({ subject: "supplement", id: _id })
                      }
                      className="rounded-[3px] border border-gray-600 px-10 flex items-center text-red-600 p-1 font-bold"
                    >
                      <MdDeleteOutline className="text-[18px]" />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      {Count && <Pagination count={Count} />}
    </div>
  );
}
