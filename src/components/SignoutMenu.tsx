import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { PiSignOutBold } from "react-icons/pi";
import { MdOutlineSecurity } from "react-icons/md";

const SignoutMenu = ({ emailID }: any) => {
  return (
    <div className="flex p-3 justify-center text-white z-30">
      <FlyoutLink href="#" FlyoutContent={PricingContent}>
        <div className="flex gap-x-2 ">
          <div className="text-white text-xs">{emailID}</div>
          <Image
            src="/navbar/user.svg"
            width={16}
            height={16}
            alt="user"
            className="cursor-pointer"
          />
        </div>
      </FlyoutLink>
    </div>
  );
};

const FlyoutLink = ({
  children,
  href,
  FlyoutContent,
}: {
  children: React.ReactNode;
  href: string;
  FlyoutContent?: React.ElementType;
}) => {
  const [open, setOpen] = useState(false);
  const showFlyout = FlyoutContent && open;

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="relative w-fit h-fit "
    >
      <a href={href} className="relative text-white">
        {children}
        <span
          style={{
            transform: showFlyout ? "scaleX(1)" : "scaleX(0)",
          }}
          className="absolute -bottom-2 -left-2 -right-2 h-1 origin-left scale-x-0 rounded-full bg-indigo-300 transition-transform duration-300 ease-out"
        />
      </a>
      <AnimatePresence>
        {showFlyout && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            style={{ translateX: "-50%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute left-0 top-12 bg-slate-900 text-white"
          >
            <div className="absolute -top-6 left-0 right-0 h-6 bg-transparent" />
            {/* <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-slate-900" /> */}
            <FlyoutContent />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const clientUrl = process.env.NEXT_PUBLIC_FRONTEND_URL;
const PricingContent = () => {
  return (
    <div className="absolute w-44  bg-white h-[10rem] left-1/2 top-0 right-0 p-6 drop-shadow-2xl rounded-lg text-slate-900 text-xs">
      <button
        onClick={() => signOut({ callbackUrl: `${clientUrl}/login` })}
        className="  w-full rounded-lg border-2 border-slate-800 px-4 py-2 font-semibold transition-colors hover:bg-slate-800 hover:text-white flex space-x-1 justify-center items-center"
      >
        <span>
          <PiSignOutBold />
        </span>
        <span>Sign Out</span>
      </button>
      <Link href="/forgotPassword">
        <button className="w-full mt-1 rounded-lg border-2 border-slate-800 px-4 py-2 font-semibold transition-colors hover:bg-slate-800 hover:text-white flex items-center justify-center ">
          <span>
            <MdOutlineSecurity />
          </span>
          <span>Change Password</span>
        </button>
      </Link>
    </div>
  );
};

export default SignoutMenu;
