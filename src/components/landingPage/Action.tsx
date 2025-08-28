import React from "react";

const Action = () => {
  return (
    <div className=" bg-slate-900 py-20">
      {/* <div className='overflow-hidden border mx-10 relative '> </div>
      <div className='absolute inset-0 bg-fuchsia-700 bg-blend-overlay [mask-image:radial-gradient(50%_50%_at_50%_35%,black,transparent)]'></div> */}

      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div
          className="group relative w-64 h-64 bg-white rounded-lg shadow-lg overflow-hidden perspective-1000"
          style={{ perspective: "1000px" }} // Add perspective for 3D effect
        >
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 opacity-0 group-hover:opacity-40 transition duration-500"></div>
          <div
            className="absolute inset-0 flex items-center justify-center transition-transform duration-500"
            style={{
              transform: "translateZ(0px)",
              transition: "transform 0.5s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateZ(20px) scale(1.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateZ(0px) scale(1)";
            }}
          >
            <div className="p-4 text-center">
              <h3 className="text-xl font-semibold text-gray-800">Hover Me!</h3>
              <p className="text-gray-600 mt-2">Watch me transform.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Action;
