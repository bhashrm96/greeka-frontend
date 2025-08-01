"use client";

import OperatorCard from "@/components/Operators";
import operatorsData from "./operatorsData.json";
import { useState, useRef, useEffect } from "react";

export default function Home() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setIsFilterOpen(false);
      }
    }

    if (isFilterOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isFilterOpen]);

  return (
    <div className="relative bg-white grid grid-rows-[auto_auto] gap-8">
      <div className="px-4 py-4 md:px-12 md:py-8">
        <div className="flex items-start justify-between">
          <div>
            <div className="font-bold text-[30px] leading-none mb-1">
              Ferry Operators
            </div>
            <div className="text-[16px]">
              Discover the{" "}
              <span className="font-semibold">57 ferry operators</span> we work
              with
            </div>
          </div>
          <button className="bg-[#00afd4] blue-400 text-white rounded-lg text-xl px-8 py-2 hidden md:block">
            {">"} Book Your Tickets
          </button>
        </div>
        <div className="flex justify-between items-center w-full">
          <div className="flex gap-4 flex-1 md:flex-none">
            <div
              className="relative rounded-lg"
              style={{ border: "1px solid rgba(0, 0, 0, 0.2)" }}
            >
              <div
                className="flex items-center gap-2 px-4 py-2 cursor-pointer"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <img
                  className="h-[18px]"
                  src={
                    isFilterOpen
                      ? "/images/filters.png"
                      : "/images/filters-close.png"
                  }
                />
                <div className="font-semibold">Filters</div>
              </div>

              {isFilterOpen && (
                <div
                  ref={filterRef}
                  className="absolute left-0 top-full bg-white w-[90vw] md:w-[400px] mt-4 "
                >
                  <div
                    className="rounded-lg"
                    style={{ border: "1px solid rgba(0, 0, 0, 0.2)" }}
                  >
                    <div className="flex justify-between items-center px-4 pt-4">
                      <div>Filters</div>
                      <img
                        onClick={() => setIsFilterOpen(false)}
                        className="h-[15px]"
                        src="/images/cross.png"
                      />
                    </div>
                    <div className="flex flex-col gap-1 p-4">
                      <div>Operating In</div>
                      <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <img src="/images/country.png" />
                        </div>

                        <select className="block w-full appearance-none bg-white border border-gray-300 rounded-md py-2 pl-8 pr-8 text-gray-900 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
                          <option>Select A Country</option>
                          <option>India</option>
                        </select>
                      </div>
                    </div>
                    <div
                      className="flex flex-col gap-1 p-4"
                      style={{ borderTop: "1px solid rgba(0, 0, 0, 0.2)" }}
                    >
                      <div>Ferry Types</div>
                      <label className="inline-flex items-center space-x-2">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-black rounded focus:ring-black"
                        />
                        <span>Normal ferries</span>
                      </label>
                      <label className="inline-flex items-center space-x-2">
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 rounded focus:ring-black"
                        />
                        <span>High-speed ferries</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div
              className="flex items-center gap-2 px-4 py-2 flex-1 md:flex-none w-full md:w-auto rounded-lg cursor-pointer"
              style={{ border: "1px solid rgba(0, 0, 0, 0.2)" }}
            >
              <img className="h-[18px]" src="/images/sort.png" />
              <div className="font-semibold">Sort By: Reviews</div>
            </div>
            <div
              className="items-center gap-2 px-6 py-2 rounded-lg hidden md:flex"
              style={{ border: "1px solid rgba(0, 0, 0, 0.2)" }}
            >
              <img className="h-[18px]" src="/images/search.png" />
              <div className="font-semibold">Search</div>
            </div>
          </div>
          <div
            className="items-center gap-2 px-6 py-2 rounded-lg hidden md:flex cursor-pointer"
            style={{ border: "1px solid rgba(0, 0, 0, 0.2)" }}
          >
            <img className="h-[18px]" src="/images/map.png" />
            <div className="font-semibold">Live Map View</div>
          </div>
        </div>
        <div className="row-span-1">
          <div className="flex flex-col gap-6">
            {operatorsData?.map((data, index) => {
              return (
                <OperatorCard key={`operator-${index}`} operatorData={data} />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
