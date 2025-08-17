import React, { useState, useEffect } from "react";
import homepic from "../../assets/darkhome.avif";
import homepic3 from "../../assets/darkhom2.avif";
import { Link } from "react-router-dom";
import Services from "./Services";
import Stats from "./Stats";
import Cvs from "./Cvs";
import { useAppContext } from "../../api/AppContext";
import Products from "./User/Products";
import DashGraphs from "./admin/DashGraphs";
import CoachingEvents from "./Coach/CoachingEvents";
import About from "./About";
import Contact from "./User/Contact";

export default function General() {
  const { CurrentUser } = useAppContext();
  const [src, setSrc] = useState(homepic);
  const pics = [homepic, homepic3];
  useEffect(() => {
    console.log(CurrentUser);

    const intervalId = setInterval(() => {
      setSrc(pics[Math.floor(Math.random() * pics.length)]);
    }, 3000);

    // Cleanup function to clear the interval
    return () => clearInterval(intervalId);
  }, [CurrentUser]); //
  return (
    <section>
      <div
        style={{ backgroundImage: `url(${src})` }}
        className="bg-cover bg-no-repeat h-[450px] flex justify-start text-white items-center font-semibold"
      >
        <div className="flex-col space-y-3 ml-6">
          <h1 className="font-bold text-4xl">PumpShot Gym</h1>
          <p className="text-sm">
            Explore our shop, connect with expert coaches, and start your
            journey towards a healthier,
            <br /> stronger you. At PumpShot, we’re committed to helping you
            achieve your best self.
          </p>
          <button className="p-3 px-8 bg-red-800 rounded-sm text-white ">
            <Link
              to={CurrentUser?.data.user[0].isAdmin ? `/dashboard` : `/store`}
            >
              Get Started Now
            </Link>
          </button>
        </div>
      </div>

      <Services />
      <Stats />
      {CurrentUser ? (
        CurrentUser.role === "user" ? (
          <Products />
        ) : CurrentUser.role === "admin" ? (
          <DashGraphs />
        ) : CurrentUser.role === 'coach' ? (
          <CoachingEvents />
        ) : (
          <Cvs />
        )
      ) : (
        <Cvs />
      )}
      <div id="about" className="mt-10 p-6 bg-red-900 text-white ">
      <About/>
  </div>
      <Contact/>
    </section>
  );
}
