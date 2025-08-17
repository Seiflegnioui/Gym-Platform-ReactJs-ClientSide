import React, { useEffect, useState } from "react";
import axiosClient from "../../../api/axiosClient";
import { useAppContext } from "../../../api/AppContext";

export default function Pagination({ count }) {
  const myAxios = axiosClient();
  const [pages, setPages] = useState(1);
  const { CurrentPage, setCurrentPage } = useAppContext();

  useEffect(() => {
    setPages(Math.ceil(count / 30)); 
  }, [count]);

  const getPreviousPage = async () => {
    if (CurrentPage > 1) {
      const previousPage = CurrentPage - 1;
      getAnotherPage(previousPage);
    }
  };

  const getNextPage = async () => {
    if (CurrentPage < pages) {
      const nextPage = CurrentPage + 1;
      getAnotherPage(nextPage);
    }
  };

  const getAnotherPage = async (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="flex justify-center items-center space-x-2 py-4">
      <button
        onClick={getPreviousPage}
        className={`px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 ${
          CurrentPage === 1 ? 'disabled:opacity-50 disabled:cursor-not-allowed' : ''
        }`}
        disabled={CurrentPage === 1}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {Array(pages)
        .fill()
        .map((_, index) => {
          const pageNumber = index + 1;
          return (
            <button
              key={pageNumber}
              onClick={() => getAnotherPage(pageNumber)}
              className={`px-4 py-2 ${
                pageNumber === CurrentPage
                  ? "bg-blue-500 text-white"
                  : "bg-white text-blue-500"
              }  rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500`}
            >
              {pageNumber}
            </button>
          );
        })}

      <button
        onClick={getNextPage}
        className={`px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 ${
          CurrentPage === pages ? 'disabled:opacity-50 disabled:cursor-not-allowed' : ''
        }`}
        disabled={CurrentPage === pages}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
