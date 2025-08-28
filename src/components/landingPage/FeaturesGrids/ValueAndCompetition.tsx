import React from "react";

const ValueAndCompetition = () => {
  return (
    <div className="relative bg-gradient-to-b from-slate-800 to-slate-900 text-white rounded-2xl p-6 shadow-lg h-full mx-auto  overflow-hidden z-0">
      <div className="hidden absolute inset-0   w-3/4 h-3/4 bg-indigo-700 rounded-full blur-[8rem] -z-10 "></div>

      {/* Chart Section */}
      <div className="flex items-end justify-center space-x-4 mb-4">
        {/* Value Bar */}
        <div className="flex flex-col items-center">
          <div
            className="bg-gradient-to-t overflow-hidden relative from-purple-700  to-purple-500 h-48 w-10 rounded-t-lg "
            style={{
              backgroundImage: "linear-gradient(180deg, #8A2BE2, #9400D3)",
            }}
          >
            {" "}
            {[...Array(20)].map((_, index) => (
              <div
                key={index}
                className="absolute rounded-xl "
                style={{
                  background:
                    "linear-gradient(273deg, rgba(255, 255, 255, 0.16) 0%, #9A9CA1 50%, rgba(255, 255, 255, 0.1) 100%)",
                  opacity: 0.8,
                  transform: "rotate(13deg)",
                  width: "40px", // Adjust width
                  height: "1.1px", // Adjust height
                  top: `${index * 10}px`, // Adjust spacing
                  left: `${index * 0}px`, // Adjust spacing
                }}
              ></div>
            ))}
          </div>
          <div className="mt-2 flex justify-center items-center gap-1 ">
            <div className="bg-purple-300 rounded-full h-2 w-2"> </div>{" "}
            <span className=" text-sm text-purple-300">Value</span>
          </div>
        </div>

        {/* Competition Bar */}
        <div className="flex flex-col items-center">
          <div
            className="relative overflow-hidden bg-gradient-to-t from-indigo-700 to-indigo-800 h-40 w-10 rounded-t-lg"
            style={{
              backgroundImage: "linear-gradient(180deg, #6366f1, #3730a3)",
            }}
          >
            {" "}
            {[...Array(20)].map((_, index) => (
              <div
                key={index}
                className="absolute rounded-lg"
                style={{
                  background:
                    "linear-gradient(273deg, rgba(255, 255, 255, 0.16) 0%, #9A9CA1 50%, rgba(255, 255, 255, 0.1) 100%)",
                  opacity: 0.8,
                  transform: "rotate(13deg)",
                  width: "40px", // Adjust width
                  height: "1.1px", // Adjust height
                  top: `${index * 10}px`, // Adjust spacing
                  left: `${index * 0}px`, // Adjust spacing
                }}
              ></div>
            ))}
          </div>
          <div className="mt-2 flex justify-center items-center gap-1 ">
            <div className="bg-indigo-300 rounded-full h-2 w-2"> </div>{" "}
            <span className=" text-sm text-indigo-300">Competition</span>
          </div>
        </div>
      </div>
      {/* Description Section */}
      <div className="text-center">
        <h2 className="text-lg font-semibold">Value and Competition</h2>
        <p className="text-sm text-gray-400 mt-2">
          Leverage AI to analyze competitors and discover value-adding
          strategies.
        </p>
      </div>
    </div>
  );
};

export default ValueAndCompetition;
