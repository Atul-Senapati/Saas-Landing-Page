import React , { useState } from 'react'


const BasicStat = () => {

    const [selectedRange, setSelectedRange] = useState("1M");
    const ranges = ["3D", "1W", "1M", "3M", "6M", "1Y"];
    const dataPoints = [
      { day: "Day 1", value: 10 },
      { day: "Day 2", value: 20 },
      { day: "Day 3", value: 15 },
      { day: "Day 4", value: 28 },
      { day: "Day 5", value: 15 },
      // { day: "Day 6", value: 30 },
      { day: "Day 7", value: 25 },
    ];

    const maxValue = Math.max(...dataPoints.map((point) => point.value));
    const chartWidth = 350; // SVG width
    const chartHeight = 100; // SVG height
    const padding = 10;
    const chartData = dataPoints.map((point, index) => ({
      x:
        (index / (dataPoints.length - 1)) * (chartWidth - padding * 2) +
        padding,
      y: chartHeight - (point.value / maxValue) * (chartHeight - padding),
    }));
  return (
    <div className=" relative bg-gradient-to-b from-slate-800 to-slate-900 p-6 rounded-2xl text-white shadow-xl h-full border-slate-900 overflow-hidden">
      <div className=" absolute top-0 right-1/2 w-60 h-60 bg-indigo-950 rounded-full blur-[10rem] z-10 "></div>

      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-gray-100 ">
            Gain Valuable Insights
          </h2>
          <p className="text-sm  text-slate-400 mb-1">
            Track your sales and leverage data-driven insights
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl sm:text-xl md:text-xl font-bold">$ 102M</p>
          <p className="text-sm text-green-400 flex items-center">
            <span className="mr-2">▲</span>12.75%
          </p>
        </div>
      </div>
      <div className="rounded-full w-full h-[1px] mb-6 bg-slate-600" />

      {/* Graph Section */}
      {/* <div className="relative mt-8 h-32">
        <div className="absolute inset-0 flex justify-center items-center">
          <div className="bg-indigo-500 text-white text-xs px-3 py-1 rounded-lg shadow-md">
            574
          </div>
        </div>
        <svg
          className="w-full h-full"
          viewBox="0 0 300 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 80 C 50 20, 100 30, 150 60 S 250 100, 290 20"
            stroke="#94a3b8"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      </div> */}

      {/* Footer Section */}
      {/* <div className="mt-4 text-left mb-2">
      
        <p className="text-sm text-gray-400 mt-2">
          Stay informed with up-to-the-minute data on customer interactions,
          preferences, and trends, enabling you to make smarter.
        </p>
      </div> */}

      {/* {ranges} */}
      <div className="flex items-center bg-gray-900 rounded-lg overflow-hidden mb-6 mx-10">
        {ranges.map((range) => (
          <div
            key={range}
            // onClick={() => setSelectedRange(range)}
            className={`flex-1 text-center p-2   text-xs font-medium   transition-colors ${
              selectedRange === range
                ? "bg-gradient-to-br  from-indigo-500 rounded-lg to-indigo-800 text-gray-200  "
                : "bg-gray-900 text-gray-500"
            }`}
          >
            {range}
          </div>
        ))}
      </div>

      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-40"
        >
          {/* Line path */}
          <path
            d={`M ${chartData
              .map((point) => `${point.x},${point.y}`)
              .join(" L ")}`}
            fill="none"
            stroke="#818cf8"
            strokeWidth="1"
          />

          {/* Gradient Fill */}
          <linearGradient id="chartGradient" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="#3730a3" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#3730a3" stopOpacity="0" />
          </linearGradient>
          <polygon
            points={`${chartData
              .map((point) => `${point.x},${point.y}`)
              .join(" ")} ${
              chartWidth - padding
            },${chartHeight} ${padding},${chartHeight}`}
            fill="url(#chartGradient)"
          />

          {/* Dots */}
          {/* {chartData.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#6366f1"
              className="hover:opacity-80"
            />
          ))} */}
        </svg>

        {/* Tooltip */}
        <div className="absolute top-4 left-24  font-medium p-2 rounded-lg  text-xs bg-indigo-600 shadow-sm shadow-indigo-600">
          Sunday 28th
        </div>
      </div>
    </div>
  );
}

export default BasicStat
