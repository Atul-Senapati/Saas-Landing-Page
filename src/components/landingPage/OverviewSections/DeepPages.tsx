import React from "react";
import Image from "next/image";
import DashboardImage from "../../../../public/Column1img.png";
import {
  FaChartLine,
  FaPaintBrush,
  FaPlug,
  FaMapSigns,
  FaShieldAlt,
  FaBell,
  FaBullseye,
  FaChartBar,
  FaFilter,
  FaExpandArrowsAlt,
  FaLightbulb,
  FaCogs,
} from "react-icons/fa";
import {
  motion,
  Variants,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import * as variants from "@/lib/MotionVariants";
import GradientText from "@/utils/GradientText";
 
// const heroVarient: Variants = {
//   start: {},
//   end: {
//     transition: {
//       staggerChildren: 0.4,
//     },
//   },
// };
 
// const heroChildVariant: Variants = {
//   start: {
//     y: 30,
//     opacity: 0,
//     filter: "blur(5px)",
//   },
//   end: {
//     y: 0,
//     opacity: 1,
//     filter: "blur(0)",
//     transition: {
//       duration: 0.7,
//       ease: "easeOut",
//     },
//   },
// };
 
const DeepPages = () => {
  return (
    <div className="bg-slate-900 text-white py-16 relative ">
      <div className="block lg:block md:block absolute top-0 -right-1/3 w-72 h-72 bg-indigo-600 rounded-full blur-[10rem] z-10"></div>
      <div className=" md:block absolute bottom-0 -left-1/3 w-72 h-72 bg-white rounded-full blur-[10rem] z-10"></div>
     
     
      <div className="container mx-auto max-w-screen-2xl w-10/12 md:w-3/4  flex flex-col lg:flex-row ">
        {/* Hero Section */}
        <motion.div
          variants={variants.staggerContainer}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="lg:w-1/2 space-y-6 h-auto"
        >
          <motion.h1
            variants={variants.fadeInLeft}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-4xl lg:text-4xl font-bold leading-tight "
          >
            Track, Manage, and Optimize{" "}
            <GradientText
              text="
           Pricing Easily"
            />
          </motion.h1>
          <motion.p
            variants={variants.fadeInLeft}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-slate-400"
          >
            Unlock efficiency and streamline operations with our intuitive
            dashboard, designed to enhance your productivity and deliver
            insights at a glance.
          </motion.p>

          <motion.div
            variants={variants.staggerContainer}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {[
              { text: "Real-Time Analytics", icon: <FaChartLine /> },
              // { text: "Customizable Interface", icon: <FaPaintBrush /> },
              // { text: "Seamless Integrations", icon: <FaPlug /> },
              { text: "User-Friendly Interface", icon: <FaMapSigns /> },
              // { text: "Data Security", icon: <FaShieldAlt /> },
              // { text: "Instant Notifications", icon: <FaBell /> },
              { text: "Interactive Charts", icon: <FaChartBar /> },
              { text: "Accurate Predictions", icon: <FaBullseye /> },
              { text: "Dynamic Data Filtering", icon: <FaFilter /> },
              { text: "Scalable Performance", icon: <FaExpandArrowsAlt /> },
              { text: "Comprehensive Insights", icon: <FaLightbulb /> },
              { text: "Automated Workflows", icon: <FaCogs /> },
            ].map(({ text, icon }) => (
              <motion.div
                variants={variants.fadeInLeft}
                initial="start"
                whileInView="end"
                viewport={{ once: true }}
                key={text}
                className="relative group overflow-hidden flex items-center  text-slate-300 gap-2 bg-gradient-to-br from-slate-800 to-slate-900 py-2 px-4 rounded-2xl"
              >
                <div className="absolute  inset-0 bg-gradient-to-br from-indigo-600 to-indigo-500 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300" />
                <div className="text-slate-400 z-10">{icon}</div>
                <div className="z-10">{text}</div>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            variants={variants.fadeInLeft}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className=" "
          >
            <button
              className="font-sans flex justify-center gap-2 items-center shadow-xl text-lg text-gray-50 bg-[#0A0D2D] backdrop-blur-md lg:font-semibold isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-indigo-600 hover:text-gray-50 before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700 relative z-10 px-4 py-2 overflow-hidden border-[1px] border-slate-600 rounded-full group"
              type="submit"
            >
              Discover More
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 19"
                className="w-8 h-8 justify-end bg-gray-100 group-hover:rotate-90 group-hover:bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-none p-2 rotate-45"
              >
                <path
                  className="fill-gray-800 group-hover:fill-gray-800"
                  d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                ></path>
              </svg>
            </button>
            {/* Discover More →{" "} */}
          </motion.div>
        </motion.div>

        {/* Dashboard Preview */}
        <div className="lg:w-1/2 mt-8 lg:mt-0 lg:ml-12 relative">
          <motion.div
            variants={variants.fadeInLeft}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="relative w-full  overflow-hidden pl-4 pt-4 rounded-tl-2xl  bg-gradient-to-tr from-slate-900 via-indigo-400 to-slate-900 "
          >
            {/* Image */}
            <motion.figure>
              <Image
                src={DashboardImage}
                alt="Dashboard Preview"
                className="w-full h-auto aspect-square object-cover rounded-tl-2xl   "
              />
            </motion.figure>

            {/* Fade Gradient */}
            {/* <div className="absolute inset-0 bg-gradient-to-br from-transparent  via-slate-800 to-slate-950 opacity-95"></div>
            <div className="absolute text-5xl font-semibold text-indigo-300 bottom-16 right-4">
              <FaCommentDollar />
            </div> */}
            {/* <motion.h1
              variants={variants.fadeInUp}
              initial="start"
              whileInView="end"
              viewport={{ once: true }}
              className="absolute text-5xl font-semibold text-slate-100 bottom-4 right-4"
            >
              Sales Driven
            </motion.h1> */}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
 
export default DeepPages;
 