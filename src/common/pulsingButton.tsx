import React from "react";

const PulsingButton = ({ text, onSubmit, width, icon }: any) => {
  return (
    <>
      <button
        style={{
          boxShadow: "0 0 0 0 rgba(51,65,85, 0.8)",
          animation: "pulse-button 1.5s infinite",
          backgroundColor: `${text == "View Result" ? "#c2410c" : "#1e293b"}`,
        }}
        onClick={onSubmit}
        className={`${width} rounded-md p-2 bg-slate-800  text-white pulse-button flex items-center justify-center gap-2`}
      >
        {icon && <span className="text-xl">{icon}</span>}
        <span>{text}</span>
      </button>
    </>
  );
};

export default PulsingButton;
