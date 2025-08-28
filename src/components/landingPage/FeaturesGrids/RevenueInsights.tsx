import React from "react";

const AIPoweredInsights = () => {
  return (
    <div className=" max-w-full mx-auto bg-gradient-to-t from-slate-900 h-full w-full to-slate-800 text-white rounded-2xl p-6 shadow-xl">
      {/* Title Section */}
      <h2 className="text-lg font-bold mb-2">AI-Powered Holiday Insights</h2>
      <p className="text-sm text-gray-400 mb-6">
        This revolutionizes your CRM data, revealing trends and predictions for
        informed decisions.
      </p>

      {/* Graph Section */}
      <div className="relative h-44 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900  opacity-90 rounded-lg"></div>

        {/* SVG Lines */}
        <svg
          className="relative z-10 w-full h-full"
          viewBox="0 0 200 100"
          preserveAspectRatio="none"
        >
          {/* Line 1 */}
          <polyline
            points="0,80 40,60 80,70 120,50 160,80 200,60"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
          />
          {/* Line 2 */}
          <polyline
            points="0,70 40,50 80,60 120,40 160,70 200,50"
            fill="none"
            stroke="#9333EA"
            strokeWidth="2"
          />
        </svg>

        {/* Highlight Point */}
        <div className="absolute top-8 left-[60%] transform -translate-x-1/2 text-center">
          {/* Highlight Line */}
          <div className="bg-gradient-to-b from-gray-600 to-transparent w-8 h-24 mx-auto rounded-sm"></div>
          {/* Circle */}
          {/* <div className="w-4 h-4 rounded-full bg-white border-3 border-blue-500 mx-auto"></div> */}
          {/* Value */}
          <span className="text-xs font-bold block text-indigo-200 -mt-28 ">52M</span>
        </div>
      </div>
    </div>
  );
};

export default AIPoweredInsights;
