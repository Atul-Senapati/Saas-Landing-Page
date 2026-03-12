import React, { useState } from "react";
import { FiPlus, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import * as variants from "@/lib/MotionVariants";
import GradientText from "@/utils/GradientText";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What makes Revio different from other tools?",
      answer:
        "Revio stands out with its AI-powered automation and intuitive design, optimizing your CRM management effortlessly.",
    },
    {
      question: "What is the project turnaround time?",
      answer:
        "Revio stands out with its AI-powered automation and intuitive design, optimizing your CRM management effortlessly.",
    },
    {
      question: "How do I start a project?",
      answer:
        "You can start by signing up and creating a new project. Our tools will guide you through each step effortlessly.",
    },
    {
      question: "Is there a free trial available before purchasing?",
      answer: "Yes, we offer a 14-day free trial for all new users.",
    },
    {
      question: "Can I upgrade or downgrade my plan later?",
      answer:
        "Absolutely, you can change your subscription plan anytime from your account settings.",
    },
    {
      question: "How secure is my data with Revio?",
      answer:
        "We prioritize security with advanced encryption and regular audits to keep your data safe.",
    },
    {
      question: "Do you offer custom design solutions?",
      answer:
        "Yes, we provide tailor-made solutions to suit your unique business needs.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, and wire transfers for your convenience.",
    },
    {
      question: "Can I request changes after delivery?",
      answer:
        "Yes, we offer post-delivery support to make adjustments as required.",
    },
    {
      question: "What tools do you use for development?",
      answer:
        "We use cutting-edge technologies like React, Node.js, and Tailwind CSS for fast and reliable solutions.",
    },
  ];

  const toggleFAQ = (index: any) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="bg-slate-900  text-white min-h-screen flex items-center justify-center ">
      <motion.div
        variants={variants.staggerContainer}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="container mx-auto max-w-screen-2xl w-10/12 md:w-3/4 "
      >
        <motion.h2
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-4xl lg:text-4xl font-bold text-center mb-4"
        >
          Frequently Asked <GradientText text="Questions" />
        </motion.h2>
        <motion.p
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-gray-400 text-center text-lg"
        >
          Get quick answers to common questions about our services.
        </motion.p>
        <motion.div
          //   variants={variants.staggerContainer}
          //   initial="start"
          //   whileInView="end"
          //   viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {faqs.map((faq, index) => (
            <motion.div
              variants={variants.fadeInUp}
              initial="start"
              whileInView="end"
              viewport={{ once: true }}
              key={index}
              className={`p-4 rounded-lg border border-slate-800 bg-gray-900 ${
                activeIndex === index ? "shadow-lg " : "shadow-md "
              }`}
            >
              {/* FAQ Header */}
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-medium text-slate-200">
                  {faq.question}
                </h3>
                <span className="text-indigo-200 font-semibold text-lg p-2 bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-800 rounded-full">
                  {activeIndex === index ? <FiX /> : <FiPlus />}
                </span>
              </div>

              {/* FAQ Answer with Smooth Animation */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  activeIndex === index ? "max-h-40" : "max-h-0"
                }`}
              >
                <p className="mt-3 text-gray-400">{faq.answer}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default FAQ;
