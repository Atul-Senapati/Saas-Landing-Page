
import React, { ReactElement, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { BiGift } from "react-icons/bi";
import { MdWifiProtectedSetup } from "react-icons/md";
import { TbStopwatch } from "react-icons/tb";
import { RiCoupon2Line } from "react-icons/ri";
import { MdOutlineSavings } from "react-icons/md";
import { MdOutlineDiscount } from "react-icons/md";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { MdOutlineFestival } from "react-icons/md";
import { RiAdvertisementLine } from "react-icons/ri";
import { TbGiftCard } from "react-icons/tb";
import  flashSale  from "../../../../public/PromoIcons/flash sale.svg"
import Image from "next/image";

const PromotionCard = () => {
  return (
    <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-6 rounded-2xl text-slate-100 shadow-xl h-full ">
      {/* Header Section */}
      <div className="flex flex-wrap md:flex-nowrap md:gap-8 justify-between gap-4 items-center md:py-6">
        <div className="  ">
          {" "}
          <h2 className="text-xl lg:text-2xl font-bold mb-2 md:mb-2">
            Find Your Best Promotion Strategy
          </h2>
          <p className="text-sm text-gray-400  text-wrap ">
            Discover effective strategies to maximize your reach, engage your
            audience, and boost your brand's growth with tailored promotion
            techniques.
          </p>
          {/* <p className="text-sm text-gray-400 hidden md:block ">
            This revolutionizes your CRM data, revealing trends and predictions
            for informed decisions.
          </p> */}
          {/* <p className="mt-6 text-sm text-indigo-400">Get more -</p> */}
        </div>

        <DivOrigami />
      </div>
    </div>
  );
}

export default PromotionCard;



const DELAY_IN_MS = 1500;
const TRANSITION_DURATION_IN_SECS = 1.5;

export const DivOrigami = () => {
  return (
    <section className="flex flex-col items-center justify-center">
      <LogoRolodex
        items={[
          <LogoItem
            key={1}
            className="bg-gradient-to-tl from-cyan-900 via-cyan-800 to-cyan-700 text-slate-100"
          >
            <BiGift /> <p className="text-base">Free Gifts</p>
          </LogoItem>,
          <LogoItem
            key={2}
            className="bg-gradient-to-tl from-indigo-900 via-indigo-800  to-indigo-700 text-slate-100"
          >
            <MdWifiProtectedSetup /> <p className="text-base">Exchange Offer</p>
          </LogoItem>,
          <LogoItem
            key={3}
            className="bg-gradient-to-tl from-green-900 via-green-800  to-green-700 text-slate-100"
          >
            <RiAdvertisementLine />
            <p className="text-base">Advertising</p>
          </LogoItem>,
          <LogoItem
            key={4}
            className="bg-gradient-to-tl from-purple-900 via-purple-800  to-purple-700 text-slate-100"
          >
            <MdOutlineDiscount /> <p className="text-base">BOGO Specials</p>
          </LogoItem>,
          <LogoItem
            key={5}
            className="bg-gradient-to-tl from-pink-900 via-pink-800  to-pink-700 text-slate-100"
          >
            <TbStopwatch /> <p className="text-base">Limited Time Deals</p>
          </LogoItem>,
          <LogoItem
            key={6}
            className="bg-gradient-to-tl from-emerald-900 via-emerald-800  to-emerald-700 text-slate-100"
          >
            <TbGiftCard /> <p className="text-base">Coupons and Vouchers</p>
          </LogoItem>,
          <LogoItem
            key={7}
            className="bg-gradient-to-tl from-yellow-900 via-yellow-800  to-yellow-700 text-slate-100"
          >
            <MdOutlineSavings />
            <p className="text-base">Cashback Offer</p>
          </LogoItem>,
          <LogoItem
            key={8}
            className="bg-gradient-to-tl from-fuchsia-900 via-fuchsia-800  to-fuchsia-700 text-slate-100"
          >
            <MdOutlineFestival />
            <p className="text-base">Holiday Promotions</p>
          </LogoItem>,
        ]}
      />
    </section>
  );
};

const LogoRolodex = ({ items }: { items: ReactElement[] }) => {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, DELAY_IN_MS);

    return () => {
      clearInterval(intervalRef.current || undefined);
    };
  }, []);

  return (
    <div
      style={{
        transform: "rotateY(-20deg)",
        transformStyle: "preserve-3d",
      }}
      className="relative z-0 h-44 w-60 shrink-0 rounded-xl bg-gray-700 shadow-xl"
    >
      <AnimatePresence mode="sync">
        <motion.div
          style={{
            y: "-50%",
            x: "-50%",
            clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
            zIndex: -index,
            backfaceVisibility: "hidden",
          }}
          key={index}
          transition={{
            duration: TRANSITION_DURATION_IN_SECS,
            ease: "easeInOut",
          }}
          initial={{ rotateX: "0deg" }}
          animate={{ rotateX: "0deg" }}
          exit={{ rotateX: "-180deg" }}
          className="absolute left-1/2 top-1/2"
        >
          {items[index % items.length]}
        </motion.div>
        <motion.div
          style={{
            y: "-50%",
            x: "-50%",
            clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
            zIndex: index,
            backfaceVisibility: "hidden",
          }}
          key={(index + 1) * 2}
          initial={{ rotateX: "180deg" }}
          animate={{ rotateX: "0deg" }}
          exit={{ rotateX: "0deg" }}
          transition={{
            duration: TRANSITION_DURATION_IN_SECS,
            ease: "easeInOut",
          }}
          className="absolute left-1/2 top-1/2"
        >
          {items[index % items.length]}
        </motion.div>
      </AnimatePresence>

      <hr
        style={{
          transform: "translateZ(1px)",
        }}
        className="absolute left-0 right-0 top-1/2 z-[999999999] -translate-y-1/2 border-t-2 border-neutral-800"
      />
    </div>
  );
};

const LogoItem = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={` h-36 w-52   rounded-lg text-6xl flex flex-col justify-center items-center  ${className}`}
    >
      {children}
    </div>
  );
};






