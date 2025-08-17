import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axiosClient from "../../../api/axiosClient";
import { FaCartShopping } from "react-icons/fa6";
import { HashLoader } from "react-spinners";
import { fillCard } from "../../../Features/user/FillCard";
import { useAppContext } from "../../../api/AppContext";
import { FaStar } from "react-icons/fa";
import { IoMdText } from "react-icons/io";
import { TbPointFilled } from "react-icons/tb";
import { GetRatingStarts } from "../../../Features/RatingStars";
import { GiMuscleFat } from "react-icons/gi";

export default function Show() {
  const [Supplement, setSupplement] = useState([]);
  const [ImageOnHover, setImageOnHover] = useState({ path: null, id: null });
  const [Recommandations, setRecommandations] = useState([]);
  const navigate = useNavigate();
  const { setRender, Render } = useAppContext();
  const [SelectedImage, setSelectedImage] = useState("");
  const [Loading, setLoading] = useState(true);
  const [Qty, setQty] = useState(1);
  const { id } = useParams();
  const [Src, setSrc] = useState("");
  const myAxios = axiosClient();

  const GetSupplement = async () => {
    try {
      const { data } = await myAxios.get(`/suplements/edit/${id}`);
      setSupplement(data);
      setSrc(data.image);
    } catch (error) {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  const SupRecommandations = async () => {
    try {
      const { data } = await myAxios.get(
        `/suplements/recommandations/${Supplement.sup_category}`
      );
      setRecommandations(data);
    } catch (error) {
      // Handle error
    }
  };

  useEffect(() => {
    SupRecommandations();
  }, [Supplement]);

  const fill = async (e) => {
    e.preventDefault();
    setRender(!Render);
    try {
      const res = await fillCard(
        Supplement,
        "supplements",
        Qty,
        `/supplement/${id}`
      );
      if (res.needsRedirection) {
        localStorage.setItem("path", `/supplement/${id}`);
        navigate(`/login`);
      }
    } catch (error) {
      // Handle error
    }
  };

  useEffect(() => {
    GetSupplement();
  }, [id]);

  return (
    <section className="m-4  p-2 bg-white shadow-md rounded-lg">
      <div className="ml-14">
        <p className="text-gray-600 font-medium">PumpShot | Supplements</p>
      </div>
      
      <section className="flex items-center  rounded-lg w-[95%] h-screen bg-white ">
        {Loading ? (
          <HashLoader />
        ) : (
          <>
            <article className="flex-col rounded-lg h-[96%] w-[15%] m-2 bg-white shadow-md">
              <div className="flex-col items-center space-y-2 h-[15%] w-[70%] m-4">
                <div
                  className={`shadow-sm ${
                    SelectedImage === Supplement.image
                      ? "border-l-4 border-red-500"
                      : "border-gray-300"
                  } rounded-lg overflow-hidden`}
                >
                  <img
                    onClick={() => {
                      setSrc(Supplement.image);
                      setSelectedImage(Supplement.image);
                    }}
                    src={`http://localhost:8000/Supplements/${Supplement.image}`}
                    alt="Supplement"
                    className="w-full h-auto object-cover cursor-pointer"
                  />
                </div>
                {Supplement.images &&
                  Supplement.images.map((img) => (
                    <div
                      key={img}
                      className={`shadow-sm ${
                        SelectedImage === img
                          ? "border-l-4 border-red-500"
                          : "border-gray-300"
                      } rounded-lg overflow-hidden`}
                    >
                      <img
                        onClick={() => {
                          setSrc(img);
                          setSelectedImage(img);
                        }}
                        src={`http://localhost:8000/Supplements/${img}`}
                        alt="Supplement"
                        className="w-full h-auto object-cover cursor-pointer"
                      />
                    </div>
                  ))}
              </div>
            </article>
            <article className="flex justify-center  rounded-lg h-[96%] w-[40%] my-2 overflow-hidden bg-white shadow-md">
              <img
                className="w-[75%] h-full object-contain"
                src={`http://localhost:8000/Supplements/${Src}`}
                alt="Supplement"
              />
            </article>
            <article className="flex-col  rounded-lg h-[96%] items-center space-y-2 w-[45%] m-2 px-16 bg-white shadow-md">
              <h1 className="font-bold text-[30px]">{Supplement.name}</h1>
              <p className="text-gray-500 text-[13px] font-medium">
                {Supplement.sup_category}
              </p>
              <div className="flex items-center space-x-5">
                <h1 className="font-medium text-gray-400 text-[18px] line-through">
                  MAD{" "}
                  {Math.round(
                    Supplement.price / ((100 - Supplement.discount) / 100)
                  )}
                </h1>
                <h1 className="font-bold text-red-700 text-[18px]">
                  MAD {Supplement.price}
                </h1>
              </div>
              <div>
                <h1 className="text-[15px]">
                  Discount of
                  <span className="font-bold text-[17px]">
                    - {Supplement.discount} %
                  </span>
                </h1>
              </div>
              <h1 className="font-medium text-[15px]">
                {Supplement.qty} Piece On PumpShot Stock
              </h1>

              <div>
                {GetRatingStarts(Supplement.g_rating)}
                <div className="flex items-center space-2">
                  <TbPointFilled />
                  <p>Choose the Quantity that you want to buy</p>
                </div>
                <form
                  className="mt-4 flex items-center outline-none"
                  onSubmit={fill}
                >
                  <input
                    onChange={(e) => setQty(e.target.value)}
                    className="border border-gray-300 bg-gray-200 px-3 w-40 h-10 rounded-lg outline-none"
                    value={Qty}
                    type="number"
                    max={Supplement.qty}
                  />
                  <div className="bg-yellow-600 w-40 text-white p-2 rounded-lg flex items-center space-x-2">
                    <FaCartShopping />
                    <button type="submit">ADD TO CARD</button>
                  </div>
                </form>
              </div>

              <div className="flex-col space-y-2">
                <div className="flex items-center space-x-2">
                  <IoMdText />
                  <h1 className="font-bold text-[17px]">Description</h1>
                </div>
                <p className="text-[14px] text-gray-900">
                  {Supplement.description}
                </p>
              </div>
            </article>
          </>
        )}
      </section>

      <section>
        <div className="text-black flex items-center font-bold text-3xl space-x-3 m-6">
          <GiMuscleFat />
          <p>Similar Supplements</p>
        </div>{" "}
        <section className="flex items-center justify-center flex-wrap space-x-2">
          {Recommandations.length === 0 ? (
            <div className="text-center text-gray-600 my-12 w-full">
              <p>No Supplements available</p>
            </div>
          ) : (
            Recommandations.map((sup) => {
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
                  <div className="absolute top-[-20px] left-1/2 transform -translate-x-1/2 z-40 text-white bg-black px-4 py-2 rounded-full w-14 h-14 flex-col items-center justify-center">
                    <p className="text-[12px] font-bold">{price}</p>
                    <p className="text-[12px] font-bold">MAD </p>
                  </div>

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
        </section>
      </section>
    </section>
  );
}
