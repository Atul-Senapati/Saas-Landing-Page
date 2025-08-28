import React from "react";
import { AiFillThunderbolt } from "react-icons/ai";
import { SiWebmoney } from "react-icons/si";
import { HiOutlineTrendingUp } from "react-icons/hi";
import { RiShoppingBag3Fill } from "react-icons/ri";

const EfficiencyCard = () => {
  return (
    <div className="w-full h-full bg-gradient-to-b from-slate-800 to-slate-900 text-white rounded-2xl p-6 shadow-xl ">
      {/* Header */}
      <h2 className=" font-bold text-lg mb-2">Optimize Pricing Strategies</h2>
      <p className=" text-gray-400 mb-4 text-sm">
        Test price and promotion combinations to identify the best strategy for
        maximizing revenue across scenarios.
      </p>
      <div className="flex">
        {" "}
        <div className="flex items-center ">
          {/* Circular Progress */}
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Background Circle */}
            <div className="absolute inset-0  rounded-full" />
            {/* Circular Progress */}
            <svg className="w-full h-full rotate-[140deg] transform">
              <defs>
                {/* Gradient for the glow */}
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
                {/* Filter for the glow */}
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Circle with gradient stroke and glow */}
              <circle
                cx="50%"
                cy="50%"
                r="40%"
                strokeWidth="4"
                stroke="url(#gradient)"
                strokeDasharray="400"
                strokeDashoffset="130"
                fill="none"
                filter="url(#glow)" /* Apply the glow filter */
              />
            </svg>

            {/* Center Text */}
            <div className="absolute flex flex-col items-center">
              <AiFillThunderbolt className="text-green-500  " />
              <span className="text-xl font-medium">68%</span>
              <span className="text-[10px] text-slate-400">Increase</span>
              <span className="text-[10px] text-slate-400">in revenue</span>
              {/* <span className="">44</span> */}
            </div>
            {/* <div className="absolute mt-32  p-1 px-2 rounded-md text-sm font-medium text-indigo-300">4 Weeks</div> */}
          </div>
        </div>
        <div className="space-y-2 w-full -ml-2">
          {/* Efficiency Card */}
          <div className="  flex items-center justify-between bg-gradient-to-r  from-slate-950 p-2 rounded-lg">
            <div>
              <span className="text-[10px] font-medium text-gray-400">
                Gross Margin
              </span>
              <p className="text-sm font-semibold text-green-400">+20%</p>
            </div>
            <HiOutlineTrendingUp className="text-2xl text-gray-400" />
          </div>

          {/* Consumption Card */}
          <div className=" flex items-center justify-between bg-gradient-to-r  from-slate-950 p-2 rounded-lg">
            <div>
              <span className="text-[10px] font-medium text-gray-400">
                Quantity
              </span>
              <p className="text-sm font-semibold">16K</p>
            </div>
            <RiShoppingBag3Fill className="text-2xl text-gray-400" />
          </div>

          {/* This Week Card */}
          <div className=" flex items-center justify-between bg-gradient-to-r  from-slate-950  p-2 rounded-lg">
            <div>
              <span className="text-[10px] font-medium text-gray-400 text-nowrap">
                Investment
              </span>
              <p className="text-sm font-semibold">$ 12M</p>
            </div>
            <SiWebmoney className="text-2xl text-gray-400 " />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EfficiencyCard;
