import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import  axiosClient  from "../api/axiosClient";
import confirm from "../assets/confirm.jpg";
import { BounceLoader } from "react-spinners";
import { IoShieldCheckmark } from "react-icons/io5";


export default function Confirmation() {
    const myAxios = axiosClient()
  const [fields, setFields] = useState({});
  const [resend, setResend] = useState(true);
  const [loading, setloading] = useState(false);
  const [Valide, setValide] = useState(false);

  const override = {
    display: "block",
    margin: "0 auto",
    borderColor: "red",
  };

  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    const fetchVerifiedUserId = async () => {
      try {
        await myAxios.post(`/auth/confirmation/${id}`);
      } catch (error) {
      
        console.error("Error fetching verified user ID:", error);
      }
    };

    fetchVerifiedUserId();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setloading(true);
    const formData = new FormData(e.target);

    try {
      await myAxios.post(
        "/Auth/verifyCode",
        Object.fromEntries(formData.entries())
      );
      setValide(true)
      setTimeout(()=>{
          navigate("/login");
      },2000)
    } catch (error) {
      console.log(error);
        switch(error.response.status){
           
            case(401):
                setloading(false)
                break
        }
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen"
      style={{ fontFamily: "poppins" }}
    >
      <section className="flex items-center w-[900px] h-[500px] shadow-gray-500 shadow-sm rounded-lg">
        <div className="relative w-[450px] h-[500px] rounded-l-lg overflow-hidden">
          <img
            src={confirm}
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
            <button className="text-white bg-red-800 font-medium px-6 py-2 rounded-[17px] mt-4"></button>
          </div>
        </div>
        <div className="max-w-md mx-auto mt-8 flex flex-col items-center justify-center space-y-3">
            {Valide ? 
            <>
            <IoShieldCheckmark className="text-red-700 text-[70px] "/>
            <p className="font-medium">Verification Succesed !</p>
            </>
            :
            loading? 
          <>
          <BounceLoader />
          <p className="text-xs font-semibold">Checking Verfication Code ...</p>
          </>
          :
          
          <>
          <h2 className="text-2xl font-semibold mb-4">Confirmation Code</h2>
          <p className="text-xs text-center max-w-96">
            Check your email and write the verification code down bellow (if you
            did not find it in the normal inbox check the span )
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
          
                <input type="hidden" name="id" value={id} />
                <div>
                  <input
                    type="text"
                    id="verificationCode"
                    name="verificationCode"
                    className="w-full px-3 py-4 border rounded-md outline-none text-center"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-red-800 text-white px-4 py-2 rounded-md font-medium"
                >
                  Submit
                </button>
            
          </form>
          <p className="text-xs text-center max-w-96">
            Did not receive any code ? click to{" "}
            <span>
              <button
                className="cursor-pointer text-xs text-blue-500 font-bold"
                onClick={() => setResend(!resend)}
              >
                Resend
              </button>
            </span>{" "}
            a new code
          </p>
          </>
            }
        
        </div>
      </section>
    </div>
  );
}
