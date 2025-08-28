import GradientText from "@/utils/GradientText";
import React from "react";
import { motion } from "framer-motion";
import * as variants from "@/lib/MotionVariants";

const CallToAction = () => {
  return (
    <div className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-16 px-4">
      <motion.div
        variants={variants.staggerContainer}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="container mx-auto text-center max-w-screen-md"
      >
        {/* Heading */}
        <motion.h1
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold leading-tight mb-4"
        >
          Your turn to power your store with Pixie—{" "}
          <GradientText text="No Code Required!" />
        </motion.h1>
        {/* Subtext */}
        <motion.p
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-slate-400 mb-8"
        >
          Reach out to us today to learn how we can help!
        </motion.p>
        {/* Buttons */}
        <motion.div
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="flex justify-center space-x-4"
        >
          <button className="bg-white text-slate-900 font-medium py-2 px-6 rounded-full hover:bg-slate-200 transition-all duration-300">
            Get Started
          </button>
          <button className="border border-slate-500 text-slate-400 py-2 px-6 rounded-full hover:text-white hover:border-white transition-all duration-300">
            Book a Live Demo
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CallToAction;
