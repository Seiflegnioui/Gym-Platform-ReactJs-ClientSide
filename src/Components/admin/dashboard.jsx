import React, { useEffect, useState } from 'react';
import { useAppContext } from '../../api/AppContext';
import { useLocation } from 'react-router-dom';
import AccountXordersGraph from './Graphs/AccountXordersGraph';
import { BsGraphDown } from "react-icons/bs";

export default function Dashboard() {
  const { setActive } = useAppContext();
  const { pathname } = useLocation();

  useEffect(() => {
    setActive(pathname);
  }, [pathname, setActive]);

  const handleChange = (e) => {
    setDate(e.target.value);
    if (e.target.value.length === 7) {
      setFetch(!fetch);
    }
  };

  return (
    <section>
      <div className="flex items-center space-x-4 m-8 text-2xl ">
        <BsGraphDown/>
      <h1 className="  font-bold">Statistics Graphs</h1>
      </div>
    <div className="flex flex-wrap p-4 ">
      <div className="flex flex-col  md:w-1/2 p-2">
        <div className="bg-gray-100 flex-1  flex items-center justify-center">
          <AccountXordersGraph />
        </div>
        <div className="bg-gray-100 flex-1 flex items-center justify-center mt-2">
          {/* Placeholder for second graph */}
          <div className="text-gray-500">Graph 2 Placeholder</div>
        </div>
      </div>
      <div className="flex flex-col w-full md:w-1/2 p-2">
        <div className="bg-gray-100 flex-1 flex items-center justify-center">
          {/* Placeholder for third graph */}
          <div className="text-gray-500">Graph 3 Placeholder</div>
        </div>
        <div className="bg-gray-100 flex-1 flex items-center justify-center mt-2">
          {/* Placeholder for fourth graph */}
          <div className="text-gray-500">Graph 4 Placeholder</div>
        </div>
      </div>
    </div>
    </section>
  );
}
