import React from "react";
import Image from "next/image";
import DashboardImage from "../../../../public/column2img.png";
import { motion } from "framer-motion";
import * as variants from "@/lib/MotionVariants";
import GradientText from "@/utils/GradientText";
import { RiBubbleChartFill } from "react-icons/ri";
import { RiBarChartBoxAiFill } from "react-icons/ri";

import { SiGooglecontaineroptimizedos } from "react-icons/si";
import { PiProjectorScreenChartFill } from "react-icons/pi";
 
const OptionMenu = () => {
  return (
    <div className="bg-slate-900 text-white min-h-screen flex items-center justify-center">
      <div className="container mx-auto max-w-screen-2xl w-10/12 md:w-3/4 flex flex-col lg:flex-row items-center lg:items-start lg:space-x-12">
        {/* Dashboard Preview */}
        <div className="lg:w-1/2 mb-8 lg:mb-0 relative">
          <motion.div
            variants={variants.fadeInRight}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="relative  w-full  overflow-hidden pr-4 pt-4 rounded-tr-2xl  bg-gradient-to-br from-slate-900 via-indigo-400 to-slate-900"
          >
            {/* Image */}
            <motion.div className="flex pt-1 pr-1 bg-slate-800 rounded-tr-2xl">
              {" "}
              {/* <div className= "relative bg-slate-900 w-[10%] h-auto"></div> */}
              <Image
                src={DashboardImage}
                alt="Dashboard Preview"
                className=" relative w-full h-auto  aspect-square object-cover rounded-tr-2xl "
              />
            </motion.div>
 
            {/* Fade Gradient */}
            {/* <div className="absolute inset-0 bg-gradient-to-l from-transparent via-slate-600 to-slate-900 opacity-95 bg-blend-screen"></div>
            <h1 className="absolute text-2xl font-semibold text-slate-100 bottom-4 left-4">
              Data-Driven Insights
            </h1> */}
          </motion.div>
        </div>
 
        {/* Hero Section */}
        <motion.div
          variants={variants.staggerContainer}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="lg:w-1/2 space-y-6 h-auto"
        >
          <motion.h1
            variants={variants.fadeInRight}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-4xl lg:text-4xl font-bold leading-tight"
          >
            Revolutionize Business with <GradientText text="AI-powered Dashboards" />
          </motion.h1>
          <motion.p
            variants={variants.fadeInRight}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-slate-400"
          >
            Simplify your workflow and access critical insights with ease. Our
            advanced dashboard helps you achieve your goals efficiently and
            effortlessly.
          </motion.p>
          <motion.div
            variants={variants.staggerContainer}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4 h-full"
          >
            {[
              {
                name: "Descriptive Analytics",
                icon: <RiBubbleChartFill />,
                description:
                  "Understand historical trends and patterns in your data.",
              },
              {
                name: "Predictive Dashboard",
                icon: <RiBarChartBoxAiFill />,
                description:
                  "Forecast future outcomes based on current data trends.",
              },
              {
                name: "Product Level Dashboard",
                icon: <PiProjectorScreenChartFill />,
                description:
                  "Analyze performance metrics for individual products.",
              },
              {
                name: "Optimization Dashboard",
                icon: <SiGooglecontaineroptimizedos />,
                description:
                  "Maximize efficiency with actionable optimization insights.",
              },
            ].map(({ name, icon, description }) => (
              <motion.div
                variants={variants.fadeInRight}
                initial="start"
                whileInView="end"
                viewport={{ once: true }}
                key={name}
                className="relative bg-gradient-to-br from-slate-700 via-gray-900 to-indigo-900 rounded-2xl text-center border border-gray-800"
              >
                <div
                  className="py-4 px-4 h-full overflow-hidden rounded-2xl flex flex-col justify-center items-center "
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 100 100'%3E%3Crect x='0' y='0' width='92' height='92' fill-opacity='0.82' fill='%230f172a'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "repeat",
                    backgroundSize: "10px 10px",
                  }}
                >
                  <div className="p-3 mb-3 bg-gradient-to-tr from-indigo-600 to-indigo-800 rounded-full text-white text-3xl shadow-md shadow-black ">
                    {icon}
                  </div>
                  <div className="font-semibold text-white text-sm mb-1 transform hover:translate-x-2 transition duration-300 ">
                    {name}
                  </div>
                  <div className="text-gray-400 text-xs text-center ">
                    {description}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};
 
export default OptionMenu;