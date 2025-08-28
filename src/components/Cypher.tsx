import React from "react";

const Cypher = () => {
  return (
    <div
      className=" fixed left-0 flex flex-col -mt-10  items-center font-poppins border  border-gray-400 
    h-screen w-80 rounded-xl bg-clip-padding backdrop-filter bg-gray-300 backdrop-blur-sm bg-opacity-40  "
    >
      <div className="w-full flex flex-col justify-center items-center">
        <div className="mt-2 flex flex-col justify-center items-center">
          <img src="icons/CypherImage.svg" alt="Cypher-logo" />
          <p className="font-medium text-gray-600 text-lg ml-1 mt-2">
            Cypher 1.0
          </p>
          <p className="text-xs text-trolley ml-1">Involead AI Assistant</p>
        </div>
        <div className="w-72 mt-2 mb-1 border-b-2"></div>
      </div>

      <div className="h-full w-full">
        <div className="h-9 w-full flex flex-row">
          <img
            src="icons/CypherImage.svg"
            alt="Cypher-logo"
            className="w-6 h-6 ml-4 mt-1"
          />
          <p className="text-slate-950 text-xs ml-2 pt-2">Cypher 1.0</p>
        </div>
        <div className="bg-gray-200 h-36 w-72 ml-4 py-2 px-2 text-black text-xs rounded-lg">
          <p>Hi Username, Cypher 1.0 this side!</p>
          <p>
            Im your AI chat assistant from Involead, ready to assist you in
            every way. Say goodbye to the stress of hunting for business data –
            its all at your fingertips now. Unlock incredible business insights
            and elevate your revenue. Lets embark on this journey together!
          </p>
        </div>
      </div>

      <div className="pb-3 mt-16 relative">
        <input
          type="text"
          placeholder="Type here..."
          className="w-72 bg-[#F5F5F5] rounded-lg px-4 py-2 focus:outline-none shadow-md border-b border-gray-400 text-xs"
        />
        <div className="flex gap-2 absolute top-2 right-2">
          <img className="h-4" src="icons/attachmentIcon.svg" />
          <img className="h-4" src="icons/micIcon.svg" />
          <img className="h-4" src="icons/sendIcon.svg" />
        </div>
      </div>
    </div>
  );
};

export default Cypher;
