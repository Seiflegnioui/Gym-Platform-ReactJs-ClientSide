import React, { useEffect, useReducer, useState } from "react";
import axiosClient from "../../../api/axiosClient";
import { useAppContext } from "../../../api/AppContext";
import Select from "react-select";
import { FaCircleExclamation } from "react-icons/fa6";
import { FaBasketShopping } from "react-icons/fa6";
import { SiCashapp } from "react-icons/si";
import { Link, useNavigate } from "react-router-dom";
import { casablanca, countries, morocco, rabat } from "./options";

export default function Form() {
  const myAxios = axiosClient();
  const [cardItems, setCardItems] = useState(null);
  const [Loading, setLoading] = useState(false);
  const [Products, setProducts] = useState(null);
  const [Index, setIndex] = useState(0);
  const { Render, setRender,NotificationSocket } = useAppContext();
  const navigate = useNavigate();

  const [country, setCountry] = useState(null);
  const [City, setCity] = useState(null);
  const [Region, setRegion] = useState(null);
  const initialState = {
    phone:"",
    postal:"",
    address:""
  }
  const reducer=(state,action)=>{
    switch(action.type){
      case("input"):
        return {...state,[action.payload.name]:action.payload.value}
      default:
        return state;
    }
  }
  const [state,dispach]=useReducer(reducer,initialState);

  const getCard = async () => {
    try {
      const { data } = await myAxios.get("/card");
      setCardItems(data);
      console.log(data);
      setProducts([...data.supplements, ...data.materials]);
    } catch (error) {
      if (error.response.status === 404) {
        navigate("/store");
      }
    }
  };

  const sendOrder =async()=>{
    try {
      setLoading(true)
      const data = {city:City,country,region:Region,...state}
      await myAxios.post("/order",data)
     
    } catch (error) {
      
    }finally{
      setLoading(false)
    }
  }

  const getTheCities = () => {
    switch (country) {
      case "morocco":
        return morocco;
      default:
        return morocco;
    }
  };

  const getTheRegions = () => {
    switch (City) {
      case "casablanca":
        return casablanca;
      case "rabat":
        return rabat;
      default:
        return casablanca;
    }
  };

  const getProductTotal = () => {
    return cardItems.supplements.length + cardItems.materials.length;
  };

  const getQuantityTotal = () => {
    return (
      cardItems.supplements.reduce((acc, sup) => acc + (parseInt(sup.qty) || 0), 0) +
      cardItems.materials.reduce((acc, mat) => acc + (parseInt(mat.qty) || 0), 0)
    );
  };

  const supOverMat = () => {
    return `${cardItems.supplements.length} / ${cardItems.materials.length}`;
  };

  const getTotalPrice = () => {
    let total = 0;
    if (cardItems.supplements) {
      cardItems.supplements.forEach((sup) => {
        total += sup.price * (sup.qty || 0);
      });
    }

    if (cardItems.materials) {
      cardItems.materials.forEach((mat) => {
        total += mat.price * (mat.qty || 0);
      });
    }

    return total;
  };

  useEffect(() => {
    getTheRegions();
  }, [City]);

  useEffect(() => {
    getTheCities();
  }, [country]);

  useEffect(() => {
    getCard();
  }, [Render]);

  return (
    <div className="flex space-x-5 items-start justify-center h-screen m-6">
      <form className="border shadow-md bg-white rounded-lg w-[60%] h-[100%] m-4 px-8 py-6">
        <div className="text-2xl font-bold flex space-x-2 items-center mb-4">
          <FaBasketShopping className="text-yellow-600" />
          <p>Complete Your Order</p>
        </div>
        <div className="flex space-x-4 items-center mb-6">
          {cardItems && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                value={cardItems.user.name}
                className="border border-gray-300 h-12 w-72 rounded-md px-4 py-2"
                disabled
              />
              <input
                type="text"
                placeholder="Email"
                value={cardItems.user.email}
                className="border border-gray-300 h-12 w-72 rounded-md px-4 py-2"
                disabled
              />
            </>
          )}
        </div>

        <div className="flex space-x-4 items-center mb-6">
          <Select
            className="h-12 w-72 rounded-md"
            options={countries}
            name="country"
            placeholder="Your Country"
            onChange={(option) => setCountry(option?.value)}
          />
          <Select
            className="h-12 w-72 rounded-md"
            options={getTheCities()}
            name="city"
            placeholder="Your City"
            onChange={(option) => setCity(option?.value)}
            isDisabled={!country}
          />
        </div>

        <div className="flex space-x-4 items-center mb-6">
          <input
            type="text"
            name="postal"
            onChange={(e)=>dispach({type:"input",payload:e.target})}
            value={state.postal}
            placeholder="Code Postal"
            className="border border-gray-300 h-12 w-72 rounded-md px-4 py-2"
          />
          <Select
            className="h-12 w-72 rounded-md"
            options={getTheRegions()}
            onChange={(option) => setRegion(option?.value)}
            name="region"
            placeholder="Your Region"
            isDisabled={!City}
          />
        </div>

        <textarea
          placeholder="Address"
          name="address"
          onChange={(e)=>dispach({type:"input",payload:e.target})}
          value={state.address}
          className="border border-gray-300 w-full h-24 rounded-md px-4 py-2 mb-4"
        ></textarea>

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          className="border border-gray-300 h-12 w-full rounded-md px-4 py-2 mb-4"
          onChange={(e)=>dispach({type:"input",payload:e.target})}
          value={state.phone}
        />
        <div className="mt-6 flex flex-col space-y-4">
          <div className="text-lg font-semibold flex space-x-2 items-center">
            <p>Verify That</p> <FaCircleExclamation className="text-red-600" />
          </div>
          <p className="text-sm font-medium">
            This is sensitive information. Please verify everything is correct.
          </p>
          <p className="text-sm font-medium">
            Verify your orders on the right side.
          </p>
          <p className="text-sm font-medium">
            After the team confirms your order, you'll get a notification on the
            platform. Stay aware.
          </p>
        </div>
      </form>
      <div className="border shadow-md bg-white rounded-lg w-[34%] h-[100%] m-4 p-4">
        <div className="text-xl font-bold flex space-x-2 items-center mb-4">
          <FaBasketShopping className="text-yellow-600" />
          <p>Order Summary</p>
        </div>
        <div className="text-md border flex flex-col space-y-2 rounded-md mb-4 p-3">
          {cardItems && (
            <>
              <article className="flex justify-between items-center py-2 border-b border-gray-200">
                <p className="font-medium">Products Total</p>
                <p>{getProductTotal()}</p>
              </article>
              <article className="flex justify-between items-center py-2 border-b border-gray-200">
                <p className="font-medium">Products Quantity</p>
                <p>{getQuantityTotal()}</p>
              </article>
              <article className="flex justify-between items-center py-2 border-b border-gray-200">
                <p className="font-medium">Supplements/Materials</p>
                <p>{supOverMat()}</p>
              </article>
              <hr className="my-2" />
              <article className="flex justify-between items-center py-2 text-lg font-semibold">
                <p>Total</p>
                <p>MAD {getTotalPrice()}</p>
              </article>
            </>
          )}
        </div>
        {Products && (
  <div className="text-sm border border-gray-200 flex flex-col space-y-3 mt-4 mx-2 p-3 rounded-md shadow-sm bg-white">
    <div className="flex items-center space-x-3 p-2 border-b border-gray-100">
      <div className="flex-shrink-0 w-[40%] h-[100px] overflow-hidden rounded-md border border-gray-200">
        {Object.keys(Products[Index]).includes("weight") ? (
          <img
            src={`http://localhost:8000/Materials/${Products[Index].image}`}
            alt={Products[Index].name}
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={`http://localhost:8000/Supplements/${Products[Index].image}`}
            alt={Products[Index].name}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="flex-grow p-2">
        <p className="font-semibold text-md mb-1">
          Product: {Products[Index].name}
        </p>
        <p className="text-xs text-gray-600">
          Weight: {Products[Index].weight} KG
        </p>
        <p className="text-xs text-gray-600">
          Price: MAD {Products[Index].price}
        </p>
        <p className="text-xs text-gray-600">
          Quantity: {Products[Index].qty} Pieces
        </p>
        <p className="text-xs text-gray-600">
          Discount: {Products[Index].discount} %
        </p>
        <p className="text-xs text-red-600 font-semibold mt-1">
          MAD{" "}
          {Math.round(
            (Products[Index].price /
              ((100 - Products[Index].discount) / 100)) *
              (Products[Index].discount / 100)
          )}{" "}
          - Discount
        </p>
      </div>
    </div>
    <div className="flex justify-between mt-3 space-x-1">
      <button
        onClick={() => setIndex((prevIndex) => Math.max(prevIndex - 1, 0))}
        className="bg-yellow-600 text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-yellow-700 transition duration-300"
      >
        Previous
      </button>
      <button
        onClick={() =>
          setIndex((prevIndex) =>
            Math.min(prevIndex + 1, Products.length - 1)
          )
        }
        className="bg-yellow-600 text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-yellow-700 transition duration-300"
      >
        Next
      </button>
      <Link
        to={`${
          Object.keys(Products[Index]).includes("weight")
            ? `/material/${Products[Index]._id}`
            : `/supplement/${Products[Index]._id}`
        }`}
        onClick={() => navigate("/review")}
        className="bg-yellow-600 text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-yellow-700 transition duration-300"
      >
        Review
      </Link>
    </div>
  </div>
)}

<button
  onClick={sendOrder}
  className="bg-yellow-600 text-white text-xs font-medium px-4 py-2 rounded-md hover:bg-yellow-700 transition duration-300 mt-4 w-full"
>
  Order
</button>

      </div>
    </div>
  );
}
