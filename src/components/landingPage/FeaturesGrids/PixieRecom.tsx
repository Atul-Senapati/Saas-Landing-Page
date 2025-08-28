import React from "react";

const Opportunities = () => {
  return (
    <div
      className="bg-gradient-to-t from-slate-900 h-full w-full to-slate-800 text-white rounded-2xl p-6 shadow-xl  mx-auto 

    "
    >
      {/* Title */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">Pixie Model Insights</h2>
        <div className="h-1 w-12 bg-gray-500 rounded-full"></div>
      </div>

      {/* Stats and Chart Container */}
      <div className="flex items-center justify-between">
        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-2 aspect-square">
          <div className="flex flex-col justify-center items-center bg-gradient-to-br from-indigo-500 to-indigo-800 rounded-lg p-2 text-center shadow-md shadow-slate-900">
            <span className="block text-2xl font-bold">
              84<span className="text-lg font-semibold">%</span>
            </span>
            <span className="text-sm text-gray-200">Accuracy</span>
          </div>
          <div className="bg-gray-900 rounded-lg p-2 text-center flex flex-col justify-center items-center shadow-inner  shadow-slate-700">
            <span className="block text-2xl font-bold">0.4</span>
            <span className="text-sm text-gray-400">Bais</span>
          </div>
          <div className="bg-gray-900 rounded-lg p-2 text-center flex flex-col justify-center items-center shadow-inner  shadow-slate-700">
            <span className="block text-2xl font-bold">8</span>
            <span className="text-sm text-gray-400">
              R<sup>2</sup>
            </span>
          </div>
          <div className="bg-gray-900 rounded-lg p-2 text-center flex flex-col justify-center items-center shadow-inner  shadow-slate-700">
            <span className="block text-2xl font-bold">
              2.6<span className="text-lg font-semibold">%</span>
            </span>
            <span className="text-sm text-gray-400">Mape</span>
          </div>
        </div>

        {/* CSS Doughnut Chart */}
        <div className="relative   size-32 lg:size-36 md:size-32   ">
          {/* Outer Circle */}
          <div className="absolute w-full h-full rounded-full bg-gray-800 shadow-black shadow-2xl"></div>
          {/* Donut Segments */}
          <div
            className="absolute w-full h-full rounded-full"
            style={{
              background:
                "conic-gradient(#6366F1 0% 50%, #60A5FA 50% 70%, #F87171 70% 80%, #9CA3AF 80% 100%)",
            }}
          ></div>
          {/* Inner Circle */}
          <div className="absolute inset-4 bg-slate-900 rounded-full flex items-center justify-center">
            <span className="lg:text-3xl md:text-2xl sm:text-sm font-bold">
              31M
            </span>
          </div>
        </div>
      </div>
      <div className="mt-6 text-center">
        {/* <h3 className="text-lg font-bold">Real-Time Customer Insights</h3> */}
        <p className="text-sm text-gray-400">
          Powerful AI model delivering accurate predictions with metrics proving
          its reliability and efficiency in data analysis.
        </p>
      </div>
    </div>
  );
};

export default Opportunities;
