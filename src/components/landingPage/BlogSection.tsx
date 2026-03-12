import React from "react";
import Image from "next/image";
import GradientText from "@/utils/GradientText";
import { motion } from "framer-motion";
import * as variants from "@/lib/MotionVariants";
import image1 from "../../../public/BlogImages/annie-spratt-QckxruozjRg-unsplash.jpg";
import image2 from "../../../public/BlogImages/ashkan-forouzani-sUlR4Iul-9c-unsplash.jpg";
import image3 from "../../../public/BlogImages/austin-distel-goFBjlQiZFU-unsplash.jpg";
import image4 from "../../../public/BlogImages/luke-chesser-JKUTrJ4vK00-unsplash.jpg";
import image5 from "../../../public/BlogImages/jon-cellier-RUsVVa57VPI-unsplash.jpg";
import image6 from "../../../public/BlogImages/suzi-kim-g0EWC4Xqv-Q-unsplash.jpg";

const blogData = [
  {
    id: 1,
    title: "Crafting Competitive Pricing Strategies for Your Business",
    description:
      "Explore how to set the right price for your products or services while staying competitive in the market and maximizing profit margins.",
    date: "Oct 18, 2024",
    readTime: "10 Min Read",
    image: image1,
  },
  {
    id: 2,
    title: "Promotions That Work: Driving Sales with Discounts and Offers",
    description:
      "Discover how to design and implement effective promotional campaigns that captivate customers and drive more sales.",
    date: "Oct 18, 2024",
    readTime: "12 Min Read",
    image: image2,
  },
  {
    id: 3,
    title: "The Psychology of Pricing: How to Attract Customers",
    description:
      "Dive into the science behind customer decision-making and learn how to use psychology to influence their purchasing behavior.",
    date: "Oct 18, 2024",
    readTime: "14 Min Read",
    image: image3,
  },
  {
    id: 4,
    title: "Seasonal Promotions: How to Maximize Revenue During Peak Times",
    description:
      "Learn strategies for planning and executing seasonal promotions that align with customer demand and boost your revenue.",
    date: "Oct 18, 2024",
    readTime: "11 Min Read",
    image: image4,
  },
  {
    id: 5,
    title: "Dynamic Pricing Models: Adapting to Market Trends",
    description:
      "Understand the benefits of dynamic pricing and how to use real-time market data to set optimal prices for your business.",
    date: "Oct 18, 2024",
    readTime: "13 Min Read",
    image: image5,
  },
  {
    id: 6,
    title: "Dynamic Pricing Models: Adapting to Market Trends",
    description:
      "Understand the benefits of dynamic pricing and how to use real-time market data to set optimal prices for your business.",
    date: "Oct 18, 2024",
    readTime: "13 Min Read",
    image: image6,
  },
];

const BlogSection = () => {
  return (
    <section className="relative isolate bg-slate-900 text-slate-100 py-16 lg:py-20 px-4">
      <div className="container mx-auto max-w-screen-2xl w-10/12 md:w-3/4">
        {/* Section Title */}
        <motion.div
          variants={variants.staggerContainer}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <motion.h2
            variants={variants.fadeInUp}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight"
          >
            Explore Our Top <GradientText text="Insights" />
          </motion.h2>
          <motion.p
            variants={variants.fadeInUp}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Discover valuable insights in our top blogs, where we dive into the
            latest trends and strategies for optimizing your CRM experience.
          </motion.p>
        </motion.div>

        {/* Blog Cards */}
        <motion.div
          variants={variants.staggerContainer}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {blogData.map((blog) => (
            <motion.article
              variants={variants.fadeInUp}
              initial="start"
              whileInView="end"
              viewport={{ once: true }}
              key={blog.id}
              className="group relative flex flex-col bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 shadow-xl hover:shadow-2xl hover:border-slate-600/60 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Blog Image */}
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={60}
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 text-slate-300 text-xs">
                  <span>{blog.date}</span>
                  <span className="text-slate-500">·</span>
                  <span>{blog.readTime}</span>
                </div>
              </div>
              {/* Blog Content */}
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <h3 className="text-lg font-semibold text-slate-100 mb-2 line-clamp-2 group-hover:text-white transition-colors">
                  {blog.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
                  {blog.description}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-400 hover:text-teal-300 transition-colors w-fit"
                >
                  Read More
                  <span className="group-hover:translate-x-0.5 transition-transform" aria-hidden>→</span>
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BlogSection;
