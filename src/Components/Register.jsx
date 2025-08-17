import React, { useState } from "react";
import axiosClient  from "../api/axiosClient";
import { Link, useNavigate } from "react-router-dom";
import signpic from "../assets/signpic.jpg";
import empty from "../assets/empty.jpg";
import { useForm } from "react-hook-form";

export default function Register() {
  const {register,formState:{errors}}=useForm({
    mode:'onBlur'
  })
  const myAxios =axiosClient()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image: null,
    pays: "",
    datenaiss: "",
  });
  const [ErrorsUnique, setErrors] = useState('');

  const navigate = useNavigate();
  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, [e.target.name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const Submit = async (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    console.log(data);

    try {
      const response = await myAxios.post("/auth/register", data);
      const { _id } = response.data;
      
      navigate(`/confirmation/${_id}`);
    } catch (error) {
      if(error.response.status === 400){
        setErrors('this email has already an account')
      }
      console.error(error);
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen"
      style={{ fontFamily: "poppins" }}
    >
      <section className="flex items-center w-[900px] h-[530px] shadow-gray-500 shadow-sm rounded-lg">
        <div className="flex flex-col justify-center items-center space-y-6 w-[450px] h-[450px]">
            <div>
              {ErrorsUnique ? 
              <div className="p-3 text-white bg-red-700 rounded-lg">{ErrorsUnique}</div>
              :''
            }
            </div>
          <form className="space-y-4" onSubmit={Submit}>
  
           
              <label
                htmlFor="image"
                className="flex items-center space-x-2 cursor-pointer"
              >
                <img
                  src={empty}
                  className="w-[60px] h-[60px] rounded-full border border-gray-400 "
                />
                <input
                  id="image"
                  {...register('image',{
                    
                  })}
                  type="file"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
              

            <div className="flex space-x-2">
              <input
                id="name"
                {...register('name',{
                  required:{
                    value:true,
                    message:'The name field is required'
                  }

                })}
                type="text"
                autoComplete="current-password"
                className=" py-2 px-2 border border-gray-300 rounded-md outline-none"
                placeholder="Full Name"
                onChange={handleChange}
              />
              <div className="">
              <input
                id="datenaiss"
                {...register('datenaiss',{
                  required:{
                    value:true,
                    message:'The name birth date is required'
                  }                })}
                type="date"
                className="w-full py-2 px-2 border border-gray-300 rounded-md outline-none"
                onChange={handleChange}
              />
            </div>
            
            </div>
            <div className="flex flex-col">

              <small className="text-red-500 text-[11px]">{errors?.datenaiss?.message}</small>
              <small className="text-red-500 text-[11px]">{errors?.name?.message}</small>
            </div>
            <div className="">
              <input
                id="email"
                {...register('email',{
                  required:{
                    value:true,
                    message:'The email field is required'
                  },
                  pattern:{
                    value:/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                    message:'this should be a valid email'
                  }
                })}
                type="text"
                className="w-full py-2 px-2 border border-gray-300 rounded-md outline-none"
                placeholder="Email"
                onChange={handleChange}
              />
              <small className="text-red-500">{errors?.email?.message}</small>

            </div>
            <div className="">
              <input
                id="password"
                {...register('password',{
                  required:{
                    value:true,
                    message:'the password id required example (lowerUPPER@22) '
                  },
                  
                  minLength:{
                    value:8,
                    message:'it should be at least 8 caracters example (lowerUPPER@22) '
                  },
                  maxLength:{
                    value:250,
                    message:'it should be between 8 and 250 caracters example (lowerUPPER@22) '
                  }
                })}
                type="password"
                className="w-full py-2 px-2 border border-gray-300 rounded-md outline-none"
                placeholder="Password"
                onChange={handleChange}
              />

            </div>
              <small className="text-red-500 text-[11px] text-center">{errors?.password?.message}</small>
            <div className="">
                <select onChange={handleChange} {...register('pays',{
                  required:{value:true,message:'the country is required'}
                })}>
                  <option value={"ma"}>Maroc</option>
                  <option value={"fr"}>France</option>
                </select>
                <small className="text-red-500">{errors?.pays?.message}</small>

              </div>
            

            <div className="text-sm">
              <a href="#" className="text-blue-500">
                You Don't Have Account?
              </a>
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-red-800 text-white px-4 py-2 font-medium rounded-md hover:bg-red-700"
              >
                Log In
              </button>
            </div>
          </form>
          <p className="text-[10px] text-gray-800 mt-4">
            Copyright-Gymedia.com | 2024
          </p>
        </div>

        <div className="relative w-[450px] h-[530px] rounded-l-lg overflow-hidden">
          <img
            src={signpic}
            alt="Login Background"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black opacity-40"></div>

          <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
            <h1 className="font-bold text-2xl mb-4">Welcome To Gymedia</h1>
            <p className="text-center text-xs">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.
              Voluptate cum, sapiente assumenda esse modi porro autem ad
              quisquam repellendus quia possimus quos, atque reiciendis,
            </p>
            <button className="text-white bg-red-800 font-medium px-6 py-2 rounded-[17px] mt-4">
              <Link to={"/login"}>Log In</Link>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
