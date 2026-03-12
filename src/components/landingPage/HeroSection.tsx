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
 
          className="flex justify-center  mb-4"
        >
          {/* <Image src={"/main-logo.png"} alt={"logo"} height={140} width={140} /> */}

        </motion.figure>
        <motion.span
          variants={heroChildVariant}
          // initial="start"
          // animate="end"
          className="text-sm  text-primary font-medium tracking-tight bg-primary/10 px-4 py-2 rounded-full bg-slate-300 "
        >
          Introducing Revio AI 1.0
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
          className="relative flex justify-center items-center w-3/4"
        >
          {/* Safari browser mockup */}
          <div className="w-full overflow-hidden rounded-xl lg:rounded-2xl border border-slate-200/80 bg-slate-100/90 shadow-2xl shadow-slate-900/25">
            {/* Safari title bar */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-b from-slate-200 to-slate-300/90 border-b border-slate-300/80">
              {/* Traffic lights */}
              <div className="flex gap-1 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              </div>
              {/* URL bar */}
              <div className="flex-1 flex items-center gap-1.5 min-w-0 mx-2 py-1 px-3 rounded-md bg-white/90 border border-slate-300/60 shadow-inner">
                <svg className="w-3 h-3 text-slate-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-xs text-slate-500 truncate">https://revio.ai/dashboard</span>
              </div>
            </div>
            {/* Browser content - hero image */}
            <div className="relative bg-white overflow-hidden">
              <Image
                src={HeroImage}
                alt="Hero image - Revio AI Dashboard"
                className="w-full h-auto block"
              />
            </div>
          </div>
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
