import React, { useState } from "react";
import loginpic from "../assets/login.jpg";
import { Link, useNavigate } from "react-router-dom";
import { useAppContext } from "../api/AppContext";
import { BounceLoader } from "react-spinners";
import axiosClient from "../api/axiosClient";
import { useForm } from "react-hook-form";

export default function Login() {
  const [ErrorsUnique, setErrors] = useState("");

  const {
    register,
    control,
    formState: { errors },
  } = useForm({
    mode: "onBlur",
  });
  const myAxios = axiosClient();
  const [loading, setloading] = useState(false);
  const [Role, setRole] = useState(null);

  const { StoreToken,NotificationSocket } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    
    const formData = new FormData(e.target);

    if (Role === "coach") {
      try {
        const response = await myAxios.post(
          "/coach/login",
          Object.fromEntries(formData.entries())
        );

        StoreToken(response.headers.getAuthorization());
        NotificationSocket.emit("join-room",response.data._id)
        navigate("/coach/home");
      } 
      catch (error) {
        if (error.response.status === 400) {
          setErrors(error.response.data.error);
        }
      } finally{
        setloading(false);


      }
    } else {
      try {
        const response = await myAxios.post(
          "/Auth/login",
          Object.fromEntries(formData.entries())
        );

        StoreToken(response.headers.getAuthorization());

        if (response.data.isAdmin) {
          navigate("/dashboard");
        } else {
          if (localStorage.getItem("path")) {
            navigate(localStorage.getItem("path"));
          } else {
            navigate("/store");
          }
        }
        setloading(false);
      } catch (error) {
        if (error.response.status === 400) {
          setErrors(error.response.data.error);
          setloading(false);
        }
      }
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen"
      style={{ fontFamily: "poppins" }}
    >
      <section className="flex items-center w-[900px] h-[530px] shadow-gray-500 shadow-sm rounded-lg">
        <div className="relative w-[450px] h-[530px] rounded-l-lg overflow-hidden">
          <img
            src={loginpic}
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
              <Link to={"/register"}>Sign In</Link>
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center space-y-6 w-[450px] h-[450px]">
          <h2 className="mb-4 font-bold text-2xl">
            {loading ? "Log in progress ..." : "Log in to your account"}
          </h2>
          {loading ? (
            <>
              <BounceLoader />
            </>
          ) : (
            <>
              <div>
                {ErrorsUnique ? (
                  <div className="p-3 text-white bg-red-700 rounded-lg ml-auto">
                    {ErrorsUnique}
                  </div>
                ) : (
                  ""
                )}
              </div>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="email-address" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email-address"
                    {...register("email", {
                      required: {
                        value: true,
                        message: "The name field is required",
                      },
                      pattern: {
                        value:
                          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                        message: "this should be a valid email",
                      },
                    })}
                    type="text"
                    autoComplete="email"
                    className="w-96 px-4  py-2 border border-gray-300 rounded-md outline-none"
                    placeholder="Email address"
                  />
                </div>
                <small className="text-red-500 text-[11px] text-center">
                  {errors?.email?.message}
                </small>

                <div>
                  <label htmlFor="password" className="sr-only">
                    Password
                  </label>
                  <input
                    id="password"
                    {...register("password", {
                      required: {
                        value: true,
                        message:
                          "the password is requiered example (lowerUPPER@22) ",
                      },

                      minLength: {
                        value: 8,
                        message:
                          "it should be at least 8 caracters example (lowerUPPER@22) ",
                      },
                      maxLength: {
                        value: 250,
                        message:
                          "it should be between 8 and 250 caracters example (lowerUPPER@22) ",
                      },
                    })}
                    type="password"
                    autoComplete="current-password"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none"
                    placeholder="Password"
                  />
                </div>
                <small className="text-red-500 text-[11px] text-center">
                  {errors?.password?.message}
                </small>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-1">
                    <input
                      type="checkbox"
                      name="role"
                      id="role"
                      value="coach"
                      onChange={(e) => setRole(e.target.value)}
                    />
                    <label>Coach</label>
                  </div>
                  <div className="flex items-center space-x-1">
                    <input
                      type="checkbox"
                      name="role"
                      id="role"
                      value="member"
                      onChange={(e) => setRole(e.target.value)}
                    />
                    <label>Member</label>
                  </div>

                  <div className="flex items-center space-x-1">
                    <input
                      type="checkbox"
                      name="role"
                      id="role"
                      value="delivery"
                      onChange={(e) => setRole(e.target.value)}
                    />
                    <label>Delivery Man</label>
                  </div>
                </div>
                <small className=" text-[11px] text-center">
                  if you're not a normal user please select your role
                </small>

                <div className="text-sm">
                  <a href="#" className="text-blue-500">
                    Forgot your password?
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
            </>
          )}
        </div>
      </section>
    </div>
  );
}
