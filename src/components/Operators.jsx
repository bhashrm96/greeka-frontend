"use client";
import React from "react";
import StarRating from "./StarRating";

const OperatorCard = ({ operatorData }) => {
  const {
    image,
    name,
    rating,
    totalReviews,
    location,
    vesselCount,
    ferryTypes,
    popularVessels,
    description,
  } = operatorData;

  return (
    <div
      className="flex flex-col bg-white rounded-lg overflow-hidden p-4"
      style={{ border: "1px solid rgba(0, 0, 0, 0.2)" }}
    >
      <div className="flex flex-col md:flex-row md:justify-between">
        <img src={image} alt={name} className="object-contain" />
        <div className="flex flex-col md:items-end">
          <h2 className="text-[25px] font-bold text-gray-800">{name}</h2>
          <div className="flex items-center mt-2 md:mt-0">
            <span className="text-yellow-500 text-lg mr-1">
              <StarRating rating={rating} />
            </span>
            <span className="text-md text-gray-600">
              by <span className="font-bold">{totalReviews} customers</span>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-col md:flex-row gap-4">
        <div className="w-full flex flex-col justify-between w-full md:w-[30%]">
          <div className="flex flex-col gap-4 mt-4 text-md text-gray-700">
            <div>
              <strong>Operates in</strong>
              <div>{location.join(", ")}</div>
            </div>
            <div className="flex flex-col">
              <div>
                <strong>Vessels:</strong> {vesselCount}
              </div>
              <div>
                <strong>Ferry Types:</strong> {ferryTypes}
              </div>
            </div>
            <div>
              <strong className="text-md text-black">Popular Vessels</strong>
              <ul className="list-disc list-inside text-md text-[#00afd4]">
                {popularVessels.join(", ")}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-4 w-full md:w-[70%]">
          <p className="text-md text-gray-600">{description}</p>

          <div className="mt-4 flex justify-end items-center">
            <a
              href="#"
              className="text-[#00afd4] text-md flex items-center gap-2 font-bold"
            >
              More About {name}
              <img
                src="/images/about-arrow.png"
                alt="arrow"
                className="w-6 h-6 inline-block"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperatorCard;
