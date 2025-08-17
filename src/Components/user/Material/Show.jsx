import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axiosClient from "../../../api/axiosClient";
import { FaCartShopping } from "react-icons/fa6";
import { HashLoader } from "react-spinners";
import { fillCard } from "../../../Features/user/FillCard";
import { useAppContext } from "../../../api/AppContext";
import { IoMdText } from "react-icons/io";
import { TbPointFilled } from "react-icons/tb";
import { GetRatingStarts } from "../../../Features/RatingStars";
import { CgGym } from "react-icons/cg";

export default function Show() {
  const { setRender, Render } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams();

  const [material, setMaterial] = useState({});
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState("");
  const [src, setSrc] = useState("");
  const [qty, setQty] = useState(1);

  const myAxios = axiosClient();

  const fetchMaterial = async () => {
    try {
      const { data } = await myAxios.get(`/material/${id}`);
      setMaterial(data);
      setSrc(data.material.image);
    } catch (error) {
      console.error("Error fetching material:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRecommendations = async () => {
    try {
      
      const { data } = await myAxios.get(`/material/recommandations/${material.material.materialcategory}
 `);
      setRecommendations(data);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
  };

  useEffect(() => {
    fetchMaterial();
  }, [id]);

  useEffect(() => {
      fetchRecommendations();
  }, [material]);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    setRender(!Render);
    try {
      const res = await fillCard(material.material, "materials", qty);
      if (res.needsRedirection) {
        localStorage.setItem("path", `/material/${id}`);
        navigate(`/login`);
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    }
  };

  return (
    <section className="m-4 p-2 bg-white shadow-md rounded-lg">
      <div className="ml-14">
        <p className="text-gray-600 font-medium">PumpShot | Materials</p>
      </div>
      <section className="flex items-center rounded-lg w-[95%] h-screen bg-white">
        {loading ? (
          <HashLoader />
        ) : (
          <>
            <article className="flex-col rounded-lg h-[96%] w-[15%] m-2 bg-white shadow-md">
              <div className="flex-col items-center space-y-2 h-[15%] w-[70%] m-4">
                <div className={`shadow-sm ${selectedImage === material.material.image ? "border-l-4 border-red-500" : "border-gray-300"} rounded-lg overflow-hidden`}>
                  <img
                    onClick={() => {
                      setSrc(material.material.image);
                      setSelectedImage(material.material.image);
                    }}
                    src={`http://localhost:8000/Materials/${material.material.image}`}
                    alt="Material"
                    className="w-full h-auto object-cover cursor-pointer"
                  />
                </div>
                {material.material.images && material.material.images.map((img) => (
                  <div key={img} className={`shadow-sm ${selectedImage === img ? "border-l-4 border-red-500" : "border-gray-300"} rounded-lg overflow-hidden`}>
                    <img
                      onClick={() => {
                        setSrc(img);
                        setSelectedImage(img);
                      }}
                      src={`http://localhost:8000/Materials/${img}`}
                      alt="Material"
                      className="w-full h-auto object-cover cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </article>
            <article className="flex justify-center rounded-lg h-[96%] w-[40%] my-2 overflow-hidden bg-white shadow-md">
              <img className="w-[75%] h-full object-contain" src={`http://localhost:8000/Materials/${src}`} alt="Material" />
            </article>
            <article className="flex-col rounded-lg h-[96%] items-center space-y-2 w-[45%] m-2 px-16 bg-white shadow-md">
              <h1 className="font-bold text-[30px]">{material.material.name}</h1>
              <p className="text-gray-500 text-[13px] font-medium">{material.category?.name}</p>
              <div className="flex items-center space-x-5">
                <h1 className="font-medium text-gray-400 text-[18px] line-through">
                  MAD {Math.round(material.material.price / ((100 - material.material.discount) / 100))}
                </h1>
                <h1 className="font-bold text-red-700 text-[18px]">MAD {material.material.price}</h1>
              </div>
              <div>
                <h1 className="text-[15px]">Discount of <span className="font-bold text-[17px]">- {material.material.discount}%</span></h1>
              </div>
              <div>
                <h1 className="text-[15px]">Material Weight <span className="font-bold text-[17px]">- {material.material.weight}KG</span></h1>
              </div>
              <h1 className="font-medium text-[15px]">{material.material.qty} Pieces On PumpShot Stock</h1>

              <div>
                {GetRatingStarts(material.material.g_rating)}
                <div className="flex items-center space-2">
                  <TbPointFilled />
                  <p>Choose the Quantity that you want to buy</p>
                </div>
                <form className="mt-4 flex items-center" onSubmit={handleAddToCart}>
                  <input
                    onChange={(e) => setQty(e.target.value)}
                    className="border border-gray-300 bg-gray-200 px-3 w-40 h-10 rounded-lg"
                    value={qty}
                    type="number"
                    max={material.material.qty}
                  />
                  <div className="bg-yellow-700 w-40 text-white p-2 rounded-lg flex items-center space-x-2">
                    <FaCartShopping />
                    <button type="submit">ADD TO CART</button>
                  </div>
                </form>
              </div>

              <div className="flex-col space-y-2">
                <div className="flex items-center space-x-2">
                  <IoMdText />
                  <h1 className="font-bold text-[17px]">Description</h1>
                </div>
                <p className="text-[14px] text-gray-900">{material.material.description}</p>
              </div>
            </article>
          </>
        )}
      </section>

      <section>
        <div className="text-black flex items-center font-bold text-3xl space-x-3 m-6">
          <CgGym />
          <p>Similar Materials</p>
        </div>
        <section className="flex items-center justify-center flex-wrap space-x-2">
          {recommendations.length === 0 ? (
            <div className="text-center text-gray-600 my-12 w-full">
              <p>No Materials available</p>
            </div>
          ) : (
            recommendations.map((mat) => {
              const { _id, name, description, image, price, qty, discount, g_rating } = mat;
              return (
                <Link to={`/material/${_id}`} key={_id} className="relative border rounded-lg m-6 flex flex-col justify-between max-w-[400px] w-[400px] h-[490px] shadow-md bg-white p-4">
                  <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 z-40 text-white bg-black px-4 py-2 rounded-full w-14 h-14 flex-col items-center justify-center">
                    <p className="text-[12px] font-bold">{price}</p>
                    <p className="text-[12px] font-bold">MAD</p>
                  </div>
                  <div className="relative w-full h-[280px] overflow-hidden mb-4">
                    <img src={`http://localhost:8000/Materials/${image}`} alt={name} className="absolute top-0 left-0 w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <h1 className="font-medium text-[20px] text-center">{name}</h1>
                    <p className="text-center text-[14px] font-medium">{description.length > 80 ? `${description.substring(0, 80)}...` : description}</p>
                    {GetRatingStarts(g_rating)}
                    <p className="font-bold text-center text-[18px]">{discount}%</p>
                    <p className="text-red-500 font-mono text-center">{qty} Pieces On Stock</p>
                    <button className="bg-black text-white rounded-full text-sm px-6 py-2 mt-2">Details</button>
                  </div>
                </Link>
              );
            })
          )}
        </section>
      </section>
    </section>
  );
}
