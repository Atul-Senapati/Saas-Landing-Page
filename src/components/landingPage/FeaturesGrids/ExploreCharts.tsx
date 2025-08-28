// import React from "react";

// const ExploreCharts = () => {
//   const data = [
//     { id: 1, label: "01", topBar: 83.5, bottomBar: null },
//     { id: 2, label: "02", topBar: null, bottomBar: 64.5 },
//     { id: 3, label: "03", topBar: 50, bottomBar: null },
//     { id: 4, label: "04", topBar: 25, bottomBar: null },
//     { id: 5, label: "05", topBar: null, bottomBar: null },
//     { id: 6, label: "06", topBar: 75, bottomBar: null },
//     { id: 7, label: "07", topBar: 100, bottomBar: null },
//   ];

//   return (
//     <div className="bg-[#0B0B24] text-white rounded-lg p-6 shadow-lg max-w-3xl mx-auto">
//       {/* Title Section */}
//       <div className="mb-6">
//         <h2 className="text-xl font-bold">Explore All The Charts</h2>
//         <p className="text-sm text-gray-400">
//           See all of the necessary statistics at the same time has never been
//           easier before.
//         </p>
//       </div>

//       {/* Chart Section */}
//       <div className="relative flex justify-between items-end h-64">
//         {data.map((item) => (
//           <div
//             key={item.id}
//             className="relative flex flex-col items-center w-10"
//           >
//             {/* Connecting line */}
//             <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gray-600"></div>

//             {/* Top bar and value */}
//             {item.topBar !== null && (
//               <>
//                 <div
//                   className="absolute bottom-[calc(20%+10px)] text-xs bg-gray-800 text-gray-300 rounded-full px-2 py-1"
//                   style={{ left: "50%", transform: "translate(-50%, -50%)" }}
//                 >
//                   <span className="text-blue-400">↗</span> {item.topBar}%
//                 </div>
//                 <div
//                   className="w-6 bg-gradient-to-t from-blue-500 to-blue-300 rounded-t-md"
//                   style={{ height: `${item.topBar}%` }}
//                 ></div>
//               </>
//             )}

//             {/* Bottom bar and value */}
//             {item.bottomBar !== null && (
//               <>
//                 <div
//                   className="absolute top-[calc(80%+10px)] text-xs bg-gray-800 text-gray-300 rounded-full px-2 py-1"
//                   style={{ left: "50%", transform: "translate(-50%, -50%)" }}
//                 >
//                   <span className="text-purple-400">↗</span> {item.bottomBar}%
//                 </div>
//                 <div
//                   className="w-6 bg-gradient-to-t from-purple-500 to-purple-300 rounded-b-md"
//                   style={{ height: `${item.bottomBar}%` }}
//                 ></div>
//               </>
//             )}

//             {/* Label */}
//             <span className="text-gray-400 text-sm mt-2">{item.label}</span>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ExploreCharts;


import React from "react";

const BarChart = () => {
  const data = [
    { value: 83.5, label: "01", change: 83.5 },
    { value: 64.5, label: "02", change: 64.5 },
    { value: 30, label: "03", change: null },
    { value: 70, label: "04", change: null },
    { value: 40, label: "05", change: null },
    { value: 90, label: "06", change: null },
    { value: 100, label: "07", change: null },
  ];

  return (
    <div className="flex items-end space-x-4 w-full h-64 bg-gradient-to-b from-indigo-900 to-black p-4">
      {data.map((item, index) => (
        <div key={index} className="relative flex flex-col items-center">
          {item.change && (
            <div className="absolute -top-8 text-xs text-indigo-300 flex items-center">
              <span className="mr-1">&#8599;</span>
              {item.change}%
            </div>
          )}
          <div
            className="bg-gradient-to-t from-indigo-700 to-white rounded-t-md w-4"
            style={{ height: `${item.value}%` }}
          ></div>
          <div className="mt-2 text-xs text-indigo-400">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default BarChart;