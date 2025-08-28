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
    <div className="bg-slate-900 text-white py-16 px-4">
      <div className="container mx-auto max-w-screen-2xl w-10/12 md:w-3/4 ">
        {/* Section Title */}
        <motion.div
          variants={variants.staggerContainer}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.h2
            variants={variants.fadeInUp}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Explore Our Top <GradientText text="Insights" />
          </motion.h2>
          <motion.p
            variants={variants.fadeInUp}
            initial="start"
            whileInView="end"
            viewport={{ once: true }}
            className="text-slate-400 text-lg"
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
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {blogData.map((blog) => (
            <motion.div
              variants={variants.fadeInUp}
              initial="start"
              whileInView="end"
              viewport={{ once: true }}
              key={blog.id}
              className="group bg-gradient-to-tr from-slate-800 to-slate-950 opacity-90 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Blog Image */}
              <motion.div
                // variants={variants.fadeInUp}
                // initial="start"
                // whileInView="end"
                // viewport={{ once: true }}
                className="relative w-full h-48"
              >
                <Image
                  src={blog.image}
                  alt={blog.title}
                  layout="fill"
                  objectFit="cover"
                  quality={50}
                  className="rounded-t-2xl  group-hover:scale-105 transition-transform delay-300 ease-in-out"
                />
              </motion.div>
              {/* Blog Content */}
              <div className="p-6">
                <motion.p
                  variants={variants.fadeInUp}
                  initial="start"
                  whileInView="end"
                  viewport={{ once: true }}
                  className="text-slate-400 text-xs mb-2"
                >
                  {blog.date} • {blog.readTime}
                </motion.p>
                <motion.h3
                  variants={variants.fadeInUp}
                  initial="start"
                  whileInView="end"
                  viewport={{ once: true }}
                  className="text-md font-bold mb-2"
                >
                  {blog.title}
                </motion.h3>
                <motion.p
                  variants={variants.fadeInUp}
                  initial="start"
                  whileInView="end"
                  viewport={{ once: true }}
                  className="text-slate-400 mb-4 text-xs"
                >
                  {blog.description}
                </motion.p>
                <motion.div
                  variants={variants.fadeInUp}
                  initial="start"
                  whileInView="end"
                  viewport={{ once: true }}
                >
                  <a
                    //   href="#"
                    className="text-indigo-400 font-medium text-xs hover:text-indigo-300"
                  >
                    Read More →
                  </a>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default BlogSection;
