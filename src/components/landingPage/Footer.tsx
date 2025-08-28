import React from "react";
import { FaTwitter, FaLinkedin, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white ">
      <div className="bg-slate-600 h-[1px] w-full" />
      <div className=" py-6 container mx-auto max-w-screen-2xl w-10/12 md:w-3/4 flex flex-col md:flex-row justify-between items-center ">
        {/* Left Section */}
        <p className="text-sm text-gray-400">
          ©Pixie 2024, All rights reserved.
        </p>

        {/* Center Section */}
        <div className="flex space-x-4 my-4 md:my-0">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full"
          >
            <FaTwitter />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-full"
          >
            <FaInstagram />
          </a>
        </div>

        {/* Right Section */}
        <a
          href="/privacy-policy"
          className="text-sm text-gray-400 hover:text-gray-200"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
};

export default Footer;
