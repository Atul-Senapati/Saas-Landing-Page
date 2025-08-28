"use client";
import React from "react";
import BasicStat from "./FeaturesGrids/BasicStat";
import ValueAndCompetition from "./FeaturesGrids/ValueAndCompetition";
import { motion, Variants } from "framer-motion";

import * as variants from "@/lib/MotionVariants";
import Opportunities from "./FeaturesGrids/PixieRecom";
import AIPoweredInsights from "./FeaturesGrids/RevenueInsights";
import GradientText from "@/utils/GradientText";
import EfficiencyCard from "./FeaturesGrids/EfficiencyCard";
import PromotionCard from "./FeaturesGrids/PromotionCard";

const Features = () => {
  return (
    <section className="relative isolate mx-auto mt-6 py-10 bg-slate-900 text-slate-100 text-center ">
      {/* <div className="block absolute top-36 -right-36 w-72 h-72 bg-gradient-to-b from-indigo-600 to-fuchsia-600 rounded-full blur-[10rem] -z-10"></div>
      <div className=" absolute bottom-0 -left-1/3 w-72 h-72 bg-indigo-600 rounded-full blur-[10rem] z-10"></div> */}
      <motion.h2
        variants={variants.fadeInUp}
        initial="start"
        whileInView={"end"}
        viewport={{ once: true }}
        className="text-4xl lg:text-4xl    font-bold "
      >
        Multiply Your Revenue With Our{" "}
        <span className="block mt-1 ">
          <GradientText text="Powerful Tools" />
        </span>
      </motion.h2>
      <motion.p
        variants={variants.fadeInUp}
        initial="start"
        whileInView={"end"}
        viewport={{ once: true }}
        className="my-6 text-lg text-slate-400 text-center mx-auto max-w-screen-2xl w-10/12 md:w-3/4 "
      >
        Explore the advanced tools designed to streamline your processes,
        enhance productivity, and drive business growth effectively
      </motion.p>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mx-auto max-w-screen-2xl w-10/12 md:w-3/4 text-left">
        <motion.div
          variants={variants.fadeInRight}
          initial="start"
          whileInView={"end"}
          viewport={{ once: true }}
          className="col-span-12 md:col-span-7"
        >
          <BasicStat />
        </motion.div>

        <motion.div
          variants={variants.fadeInLeft}
          initial="start"
          whileInView={"end"}
          viewport={{ once: true }}
          className="col-span-12 md:col-span-5"
        >
          <Opportunities />
        </motion.div>

        <motion.div
          variants={variants.fadeInRight}
          initial="start"
          whileInView={"end"}
          viewport={{ once: true }}
          className="col-span-12 lg:col-span-4 md:col-span-5"
        >
          <ValueAndCompetition />
        </motion.div>
        <motion.div
          variants={variants.fadeInUp}
          initial="start"
          whileInView={"end"}
          viewport={{ once: true }}
          className="col-span-12 lg:col-span-4 md:col-span-7"
        >
          <AIPoweredInsights />
        </motion.div>
        <motion.div
          variants={variants.fadeInLeft}
          initial="start"
          whileInView={"end"}
          viewport={{ once: true }}
          className="col-span-12 lg:col-span-4 md:col-span-12"
        >
          <EfficiencyCard />
        </motion.div>
        <motion.div
          variants={variants.fadeInUp}
          initial="start"
          whileInView={"end"}
          viewport={{ once: true }}
          className="col-span-12 lg:col-span-12 md:col-span-12">
          <PromotionCard />
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
