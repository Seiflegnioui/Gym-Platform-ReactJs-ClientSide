import React, { useEffect, useState } from 'react';
import axiosClient from '../../../api/axiosClient';
import { Chart } from "react-google-charts";

export default function AccountXordersGraph() {
  const [data, setData] = useState([["Year", "Orders", "User Accounts"], ["2024/8", 0, 0], ["2024/7", 3, 0], ["2024/6", 0, 1]]);
  const [date, setDate] = useState(""); 
  const [fetch, setFetch] = useState(false); 
  const [error, setError] = useState(null);

  const myAxios = axiosClient();

  const options = {
    chart: {
      title: "PumpShot Performance",
      subtitle: "Accounts and Orders over Time",
    },
  };

  const getOrdersAndAccountsStats = async () => {
    try {
      let res;
      if (date) {
        res = await myAxios.get(`/admin/stats/getOrdersAndAccountsStats?date=${date}`);
      } else {
        const year = new Date().getFullYear().toString();
        const month = new Date().getMonth().toString().padStart(2, '0');
        res = await myAxios.get(`/admin/stats/getOrdersAndAccountsStats?date=${month}/${year}`);
      }
      setData(res.data);
      setError(null);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setError("Invalid date format. Please use MM/YYYY.");
      } else {
        setError("An error occurred. Please try again.");
      }
    }
  };

  useEffect(() => {
    getOrdersAndAccountsStats();
  }, [fetch]);

  const handleChange = (e) => {
    setDate(e.target.value);
    if (e.target.value.length === 7) {
      setFetch(!fetch);
    }
  };

  return ( 
    <div className='w-[100%]'>
      <div className="w-full mb-4">
        <label className="block mb-2">The Date Specified (Format eg. 01/2024)</label>
        <input 
          type="text" 
          onChange={handleChange} 
          className="border border-gray-300 rounded p-2 w-full" 
        />
        {error && <div className="text-red-500 mt-2">{error}</div>}
      </div>

      <Chart
        chartType="Line"
        width="100%"
        height="400px"  // Increased height for better visibility
        data={data}
        options={options}
      />
    </div>
  );
}
