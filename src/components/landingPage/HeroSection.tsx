"use client"
import React, { useRef } from "react";
import Image from "next/image";
import HeroImage from "../../../public/KPIDashboard.png";
// import { motion } from "motion/react";
// import {motion} from "framer-motion"

import { motion, Variants, useScroll, useSpring, useTransform } from "framer-motion";

const heroVarient: Variants = {
  start: {},
  end: {
    transition: {
      staggerChildren: 0.4,
    },
  },
};

const heroChildVariant: Variants = {
  start: {
    y: 30,
    opacity: 0,
    filter: "blur(5px)",
  },
  end: {
    y: 0,
    opacity: 1,
    filter: "blur(0)",
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const HeroSection = () => {

  const heroBannerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroBannerRef,
    offset: ['start 1080px', '50% start']
  })

  const scrollYtransform = useTransform(scrollYProgress, [0, 1], [0.85, 1.15])

  const scale = useSpring(scrollYtransform, {
    stiffness: 300,
    damping: 30,
    restDelta: 0.001
  })




  return (
    <section className="relative flex flex-col items-center justify-center py-12 lg:py-20 ">
      <motion.div
        variants={heroVarient}
        initial="start"
        animate="end"
        className="text-center"
      >
        <motion.figure
          variants={heroChildVariant}
          // initial="start"
          // animate="end"
          className="flex justify-center  mb-4"
        ><Image src={"/main-logo.png"} alt={"logo"} height={140} width={140} />

        </motion.figure>
        <motion.span
          variants={heroChildVariant}
          // initial="start"
          // animate="end"
          className="text-sm  text-primary font-medium tracking-tight bg-primary/10 px-4 py-2 rounded-full bg-slate-300 "
        >
          Introducing PIXIE 1.0
        </motion.span>
        <motion.h1
          variants={heroChildVariant}
          className="mt-8 text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-slate-800 "
        >
          Profitable sales made{" "}
          <span className="block -mt-2 bg-gradient-to-l from-blue-500 via-teal-500 to-green-500 text-transparent bg-clip-text">
            super easy!
          </span>
        </motion.h1>

        <motion.p
          variants={heroChildVariant}
          className="max-w-xl mx-auto mt-4  sm:text-sm md:text-md lg:text-lg text-muted-foreground  w-10/12 md:w-3/4"
        >
          Your Ultimate One-Stop Solution for Revenue Optimization! We at
          InvoLead make it super easy for you to get profit everytime!
        </motion.p>

        {/* <div className="mt-7 mb-12">
          <Link href="/login">
     
          </Link>
        </div> */}
      </motion.div>

      <div className="relative flex justify-center items-center max-w-screen-2xl py-10 mx-auto mt-8 isolate">
        <motion.figure
          initial={{
            y: 120,
            opacity: 0,
            filter: "blur(5px)",
          }}
          animate={{
            y: 0,
            opacity: 1,
            filter: "blur(0)",
          }}
          transition={{
            duration: 1.5,
            delay: 0.5,
            ease: "backInOut",
          }}
          ref={heroBannerRef}
          style={{ scale }}
          className="relative flex justify-center items-center  "
        >
          <Image
            src={HeroImage}
            alt="Hero image"
            // height={615}
            // width={1168}
            className="relative  w-3/4 border rounded-lg lg:rounded-2xl shadow-2xl"
          />
        </motion.figure>

        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 2,
            delay: 0.5,
            ease: "backInOut",
          }}
          className="absolute flex justify-center items-center  -z-10 bg-slate-700 inset-5 blur-[50px] mx-12 "
        ></motion.div>
        <motion.div
          initial={{
            scale: 0.4,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            duration: 2,
            delay: 1,
            ease: "backInOut",
          }}
          className="absolute  flex justify-center items-center  inset-0 bg-indigo-900 blur-[200px] scale-y-75 scale-x-75 rounded-full -z-10  "
        ></motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
