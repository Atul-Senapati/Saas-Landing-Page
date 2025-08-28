"use client";
import Image from "next/image";
import React, { useState, createContext, useContext, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Navigation } from "@/utils/sidebarNavigation";
import { ChevronLast, ChevronFirst } from "lucide-react";
import Link from "next/link";
import { useDashboardContext } from "@/context/ContextProvider";
import { useRouter } from "nextjs-toploader/app";

const isHidden = ["/signUp", "/login", "/forgotPassword", "/", "/home", "/landingPage"];
interface SidebarContextType {
  expanded: boolean;
}
const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

const SideBar = () => {
  const param = useSearchParams();
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const router=useRouter()

  const handleSidebarExpand = () => {
    setExpanded((prev) => !prev);
  };

  const isActive = (url: string) => {
    return pathname === url;
  };

  if (isHidden.includes(pathname)) return null;

  return (
    <SidebarContext.Provider value={{ expanded }}>
      <div className="h-screen z-50  bg-slate-800 pb-10 fixed top-0 left-0 transition-all duration-400 ease-in-out min-w-14 ">
        <div
          className={`flex flex-col font-medium font-poppins  w-full p-1 ${
            expanded ? "items-start " : "justify-center"
          } `}
        >
          <div className="rounded-full w-fit cursor-pointer " onClick={()=>router.push('/landingPage')}>
            {" "}
            <Image
              src="/price.png"
              className={`m-2 rounded-[100%]"}`}
              alt="uu"
              height={30}
              width={30}
              style={{ borderRadius: "100%" }}
            />
          </div>

          <div
            className={`w-full p-1 m-2 flex ${expanded ? "justify-end" : ""}`}
          >
            <button
              onClick={handleSidebarExpand}
              className="p-1 rounded-lg text-black bg-gray-50 hover:bg-gray-100"
              title={expanded ? "Close Sidebar" : "Open Sidebar"}
            >
              {expanded ? (
                <ChevronFirst className="h-4 w-4" />
              ) : (
                <ChevronLast className="h-4 w-4" />
              )}
            </button>
          </div>

          {Object.keys(Navigation).map((navigate) => (
            <SidebarItem
              key={navigate}
              icon={
                <Image
                  src={
                    isActive(Navigation[navigate].url)
                      ? `/sidebar/${Navigation[navigate].activeIcon}`
                      : `/sidebar/${Navigation[navigate].icon}`
                  }
                  width={15}
                  height={15}
                  alt={navigate}
                />
              }
              text={navigate}
              active={isActive(Navigation[navigate].url)}
              url={Navigation[navigate].url}
              param={param}
            />
          ))}
        </div>
        {/* <Next /> */}
      </div>
    </SidebarContext.Provider>
  );
};

const SidebarItem = ({ icon, text, active, url, param }: any) => {
  const { expanded }: any = useContext(SidebarContext);

  let projectName = param.get("projectName") as string;
  let sessionName = param.get("sessionName") as string;

  const { pixieModalProgress, setPixieModalProgress } = useDashboardContext();

  useEffect(() => {
    setPixieModalProgress(pixieModalProgress);
  }, [pixieModalProgress]);

  // const res = {
  //   s1: "yes",
  //   s2: "no",
  //   s3: "no",
  // };

  // const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
  //   if (res.s1 === "no") {
  //     toast.error("col not build");

  //     e.preventDefault();
  //   } else if (res.s2 === "no") {
  //     toast.error("model not build");
  //     e.preventDefault();
  //   } else if (res.s3 === "no") {
  //     toast.error("selection modal not build");
  //     e.preventDefault();
  //   }
  // };

  const linkHref = {
    pathname: url,
    query: {
      projectName: projectName,
      sessionName: sessionName,
      modelStatus: JSON.stringify(pixieModalProgress),
    },
  };

  return (
    <Link href={linkHref}>
      <div
        className={`relative flex item-center p-2 m-2 font-medium rounded-md cursor-pointer  text-white transition-colors  group ${
          active
            ? "bg-gradient-to-tr from-indigo-200 to-indigo-100 text-indigo-800 "
            : "hover:bg-indigo-50 text-gray-600 hover:text-black "
        }`}
      >
        <div
          className={`flex  justify-center group-hover:filter group-hover:grayscale group-hover:brightness-0 group ${active ? "brightness-0" : ""}`}
        >
          {icon}
          <span
            className={`overflow-hidden transition-all  text-xs ${expanded ? "ml-3 " : "w-0"}`}
          >
            {" "}
            {expanded && text}
          </span>
        </div>
        {!expanded && (
          <div
            className="absolute  left-full rounded-md px-2 py-1 ml-3 bg-indigo-100 text-indigo-800 text-sm invisible opacity-20 -translate-x-3 transition-opacity group-hover:visible group-hover:opacity-100 group-hover:translate-x-0"
            style={{ top: "50%", transform: "translateY(-50%)" }}
          >
            <span
              className={`overflow-hidden transition-all text-xs ${expanded ? "ml-3 " : "w-0"}`}
            >
              {text}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
};

export default SideBar;
