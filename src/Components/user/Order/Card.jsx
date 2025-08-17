import React, { useState, useEffect } from "react";
import axiosClient from "../../../api/axiosClient";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../../../api/AppContext";
import { FaBasketShopping } from "react-icons/fa6";
import {
    IoSearchSharp,
    IoChatbubbleEllipsesSharp,
    IoClose,
  } from "react-icons/io5";
export default function Card() {
  const [myCard, setMyCard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [cardItems, setCardItems] = useState(null);
  const [FiltredcardItems, setFiltredCardItems] = useState(null);
  const myAxios = axiosClient();
  const navigate = useNavigate();
  const { Render, setRender } = useAppContext();

  const getCard = async () => {
    try {
      const { data } = await myAxios.get("/card");
      setCardItems(data);
      setFiltredCardItems(data)
    } catch (error) {
      console.log(error.response.status);
      if (error.respponse.status === 403) navigate("/dashboard");
    }
  };

  const Cancel = async (id, collection) => {
    try {
      setLoading(true);
      console.log(cardItems)
      const  newCard = cardItems[collection].filter((item)=>item._id !== id)
      setFiltredCardItems({...cardItems,[collection]:newCard})
      await myAxios.put(`/card/${id}?collection=${collection}`);
      setRender(!Render);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCard();
  }, [Render]);

  return (
    <div className="p-6 max-w-4xl mx-auto font-medium">
      <div>
        <h1 className="text-2xl font-bold mb-6">Supplements Card</h1>
        <table className="min-w-full bg-white border-b border-gray-300 rounded-lg shadow-md">
          <thead className="border-b border-gray-200">
            <tr>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Product
              </th>
              
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Category
              </th>

              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Quantity
              </th>

              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Cancel
              </th>

              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Price
              </th>
            </tr>
          </thead>
          <tbody>
            {FiltredcardItems ? (
              FiltredcardItems.supplements.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-gray-500">
                    <div className="empty-state-message">
                      <p className="text-lg font-semibold mb-2">
                        Your Supplement Shopping Cart is empty!
                      </p>
                      <Link
                        to="/store"
                        className="text-blue-500 hover:underline"
                      >
                        Go to store
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                FiltredcardItems.supplements.map((sup) => (
                  <tr key={sup._id} className="border-b border-gray-200">
                    <td className="py-4 px-4 text-sm text-gray-700 flex items-center space-x-4 ">
                      <img
                        className="w-20 h-20"
                        src={`http://localhost:8000/Supplements/${sup.image}`}
                        alt={sup.name}
                      />
                      <div>
                        <p className=" font-bold text-black text-[20px]">
                          {sup.name}
                        </p>
                        <p className="font-medium text-[10px]">
                          {sup.description.substring(0,30)}...
                        </p>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                       {sup.sup_category}
                    </td>
                    <td className="py-4 px-4">
                      <input
                        type="number"
                        defaultValue={sup.qty}
                        className="border border-gray-300 rounded-md p-2 w-[80px]"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => Cancel(sup._id, "supplements")}
                        className=" text-black px-4 py-1 rounded border border-gray-300 h-11 transition"
                      >
                        <IoClose/>

                      </button>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      MAD {sup.price * sup.qty}
                    </td>
                  </tr>
                ))
              )
            ) : (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500">
                  <div className="empty-state-message">
                    <p className="text-lg font-semibold mb-2">
                      Your Supplement Shopping Cart is empty!
                    </p>
                    <Link to="/store" className="text-blue-500 hover:underline">
                      Go to store
                    </Link>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-6">
        <h1 className="text-2xl font-bold mb-6">Materials Card</h1>
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Product
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Name
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Category
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Total Price
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Quantity
              </th>
              <th className="py-3 px-4 text-left text-sm font-medium text-gray-600">
                Cancel
              </th>
            </tr>
          </thead>
          <tbody>
            {FiltredcardItems ? (
              FiltredcardItems.materials.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-6 text-center text-gray-500">
                    <div className="empty-state-message">
                      <p className="text-lg font-semibold mb-2">
                        Your Materials Shopping Cart is empty!
                      </p>
                      <Link
                        to="/store"
                        className="text-blue-500 hover:underline"
                      >
                        Go to store
                      </Link>
                    </div>
                  </td>
                </tr>
              ) : (
                FiltredcardItems.materials.map((mat) => (
                  <tr key={mat._id} className="border-b border-gray-200">
                    <td className="py-4 px-4 text-sm text-gray-700">
                      <img
                        className="w-24 h-24"
                        src={`http://localhost:8000/Materials/${mat.image}`}
                        alt={mat.name}
                      />
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {mat.name}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      {mat.materialcategory}
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-700">
                      MAD {mat.price * mat.qty}
                    </td>
                    <td className="py-4 px-4">
                      <input
                        type="number"
                        defaultValue={mat.qty}
                        className="border border-gray-300 rounded-md p-2 w-[80px]"
                      />
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => Cancel(mat._id, "materials")}
                        className=" text-black px-4 py-1 rounded transition"
                      >
                        <IoClose/>
                      </button>
                    </td>
                  </tr>
                ))
              )
            ) : (
              <tr>
                <td colSpan="5" className="py-6 text-center text-gray-500">
                  <div className="empty-state-message">
                    <p className="text-lg font-semibold mb-2">
                      Your Supplement Shopping Cart is empty!
                    </p>
                    <Link to="/store" className="text-blue-500 hover:underline">
                      Go to store
                    </Link>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {FiltredcardItems && (
        <Link
          to={`/order/${FiltredcardItems._id}`}
          className="mt-6 flex items-center space-x-4 bg-yellow-600 text-white px-4 py-2 rounded-sm font-medium hover:bg-yellow-600 transition"
        >
          <FaBasketShopping />
          Shop Now
        </Link>
      )}
    </div>
  );
}
