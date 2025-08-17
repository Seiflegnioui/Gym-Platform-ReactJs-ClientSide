import React, { useState } from "react";
import statspic from "../../assets/home.jpg";
import ScrollTrigger from "react-scroll-trigger";
import CountUp from "react-countup";

export default function Stats() {
    const [countUp,setCountUp]=useState(false)
  return (
    <ScrollTrigger onEnter={()=>setCountUp(true)}  id='stats'
      style={{ backgroundImage: `url(${statspic})` }}
      className="bg-cover bg-no-repeat h-[500px] text-white font-semibold flex flex-col justify-center items-center"
    >
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Statistics</h1>
        <p className="text-sm max-w-xl mx-auto">
          PumpShots has a lot of people. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum sequi maiores, odit sit aperiam soluta inventore obcaecati molestias asperiores archi.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-32">
        <section className="flex flex-col items-center text-center">
          <div className="h-[150px] w-[150px] flex items-center justify-center rounded-full">
            <h1 className="text-[150px] font-bold">
            {countUp &&
            <CountUp start={0} end={8} delay={0}/>
                }
            </h1>
          </div>
          <h2 className="text-lg font-bold mt-4">Experimented Coaches</h2>
          <p className="text-xs max-w-[200px] mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, commodi quas! Accusantium, quod corporis, porro cum.
          </p>
        </section>
        <section className="flex flex-col items-center text-center">
          <div className="h-[150px] w-[150px] flex items-center justify-center rounded-full">
            <h1 className="text-[150px] font-bold">
                {countUp &&
            <CountUp start={0} end={699} delay={0}/>
                }

            </h1>
          </div>
          <h2 className="text-lg font-bold mt-4">Products</h2>
          <p className="text-xs max-w-[200px] mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, commodi quas! Accusantium, quod corporis, porro cum.
          </p>
        </section>
        <section className="flex flex-col items-center text-center">
          <div className="h-[150px] w-[150px] flex items-center justify-center  rounded-full">
            <h1 className="text-[150px] font-bold">
            {countUp &&
            <CountUp start={0} end={878} delay={0}/>
                }
            </h1>
          </div>
          <h2 className="text-lg font-bold mt-4">Members</h2>
          <p className="text-xs max-w-[200px] mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur, commodi quas! Accusantium, quod corporis, porro cum.
          </p>
        </section>
      </div>
    </ScrollTrigger>
  );
}
