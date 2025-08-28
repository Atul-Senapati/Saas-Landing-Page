"use client";
import React from "react";
import { FaArrowLeft } from "react-icons/fa6";
import { useRouter } from "nextjs-toploader/app";
import Lottie from "lottie-react";
import animationData from "../../public/404error.json";

interface ContentRendererProps {
  projectName: string;
  sessionName: string;
  title?: string;
  description?: string;
  btnInfo?: string;
  navRoute?: string;
}

const ContentRenderer = ({
  projectName,
  sessionName,
  title,
  description,
  btnInfo,
  navRoute,
}: ContentRendererProps) => {
  // {isOpen}:any

  const router = useRouter();

  const handleClick = () => {
    // setClick(!isOpen)
    router.push(
      `${navRoute}?projectName=${encodeURIComponent(
        projectName
      )}&sessionName=${encodeURIComponent(sessionName)}`
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-8 rounded-lg shadow-lg text-center ">
        <div className="w-full flex justify-center items-center">
          <Lottie className="h-[20rem]" animationData={animationData} />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-gray-800">{title}</h1>
        <p className="mt-2 text-gray-600">{description}</p>
        <div className="mt-6 flex justify-center space-x-4">
          <button
            onClick={handleClick}
            className="flex items-center px-4 py-2 text-base font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 rounded-md"
          >
            <FaArrowLeft className="w-10 h-5 " />
            {btnInfo}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContentRenderer;
