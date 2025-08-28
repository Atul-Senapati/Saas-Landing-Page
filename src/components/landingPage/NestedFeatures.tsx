// import { cn } from "@/lib/utils";
"use client";
import React from "react";
import {
  IconAdjustmentsBolt,
  IconCloud,
  IconCurrencyDollar,
  IconEaseInOut,
  IconHeart,
  IconHelp,
  IconRouteAltLeft,
  IconTerminal2,
} from "@tabler/icons-react";
import { Grid } from "./MoreGrids";

import { motion } from "framer-motion";
import * as variants from "@/lib/MotionVariants";
import GradientText from "@/utils/GradientText";

export function NestedFeatures() {
  const features = [
    {
      id: 1,
      title: "Built for Pricing Experts",
      description:
        "Engineered for pricing analysts, marketers, and decision-makers.",
      icon: <IconTerminal2 />,
    },
    {
      id: 2,
      title: "Ease of Integration",
      description:
        "Seamlessly integrates with your existing CRM and eCommerce platforms.",
      icon: <IconEaseInOut />,
    },
    {
      id: 3,
      title: "Flexible Pricing Strategies",
      description:
        "Leverage dynamic pricing, promotional offers, and discount tiers to stay competitive.",
      icon: <IconCurrencyDollar />,
    },
    {
      id: 4,
      title: "Real-Time Insights",
      description:
        "Monitor market trends and customer behavior with 100% uptime.",
      icon: <IconCloud />,
    },
    {
      id: 5,
      title: "Multi-Tenant Support",
      description:
        "Manage pricing strategies across multiple regions and customer segments with ease.",
      icon: <IconRouteAltLeft />,
    },
    {
      id: 6,
      title: "24/7 Customer Support",
      description:
        "Get help anytime from our expert team or AI-powered assistants.",
      icon: <IconHelp />,
    },
    {
      id: 7,
      title: "Satisfaction Guarantee",
      description:
        "If our tool doesn't meet your needs, we'll work tirelessly to make it right.",
      icon: <IconAdjustmentsBolt />,
    },
    {
      id: 8,
      title: "Comprehensive Features",
      description:
        "From pricing simulations to performance tracking, we’ve got everything you need.",
      icon: <IconHeart />,
    },
  ];

  return (
    <div className="w-full bg-slate-900  flex flex-col items-center ">
      {" "}
      <motion.div
        variants={variants.staggerContainer}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="lg:w-1/2 container mx-auto max-w-screen-2xl w-10/12 md:w-3/4 text-slate-100 pb-4 md:pb-8"
      >
        <motion.h1
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-4xl md:text-4xl lg:text-4xl font-bold  text-center mb-4"
        >
          Practical Use Cases That{" "}
          <GradientText
            text="
            Drive Results"
          />
        </motion.h1>
        <motion.p
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-slate-400 text-center text-lg"
        >
          Unlock efficiency and streamline operations with our intuitive
          dashboard, designed to enhance your productivity and deliver insights
          at a glance.
        </motion.p>
      </motion.div>
      <motion.div
        variants={variants.staggerContainer}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  relative z-10 py-6 container mx-auto max-w-screen-2xl w-10/12 md:w-3/4 "
      >
        {features.map((feature, index) => (
          <Feature key={feature.id} {...feature} index={index} />
        ))}
      </motion.div>
    </div>
  );
}

const Feature = ({
  id,
  title,
  description,
  icon,
  index,
}: {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div className="">
      {" "}
      <motion.div
        variants={variants.fadeInUp}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        key={id}
        className={`overflow-hidden flex h-full flex-col lg:border-r-[2px] bg-gradient-to-br  from-slate-950  to-slate-900  py-10 relative group/feature dark:border-neutral-900        
        `}
      >
        <Grid size={20} />
        {id < 5 && (
          <div className="opacity-0 group-hover/feature:opacity-80 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-slate-800  to-transparent pointer-events-none" />
        )}
        {id >= 5 && id < 9 && (
          <div className="opacity-0 group-hover/feature:opacity-80 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-slate-800  to-transparent pointer-events-none" />
        )}
        <motion.div
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="mb-4 relative z-10 px-10 text-indigo-300 "
        >
          {icon}
        </motion.div>
        <motion.div
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-lg font-bold mb-2 relative z-10 px-10"
        >
          <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-indigo-500 transition-all duration-200 origin-center" />
          <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
            {title}
          </span>
        </motion.div>
        <motion.p
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-sm text-gray-500 max-w-xs relative z-10 px-10"
        >
          {description}
        </motion.p>
      </motion.div>
    </div>
  );
};
