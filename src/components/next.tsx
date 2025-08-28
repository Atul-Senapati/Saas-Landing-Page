import Image from "next/image";
import React from "react";
import NextArrow from "@/../public/nextArrow.svg";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type NavigationProps = {
  [key: string]: {
    next: string;
  };
};

const navigation: NavigationProps = {
  "/dashboard": {
    next: "/modelBuilding",
  },
  "/modelBuilding": {
    next: "/ModelOutput",
  },
  "/ModelOutput": {
    next: "/predictiveDashBoard",
  },
  "/predictiveDashBoard": {
    next: "/ProductLevelView",
  },
};

const Next = () => {
  const pathname = usePathname();
  const router = useRouter();
  const params = useSearchParams();
  const projectName = params.get("projectName");
  const sessionName = params.get("sessionName");

  const handleNext = () => {
    router.push(
      `${navigation[pathname].next}?projectName=${encodeURIComponent(projectName as string)}&sessionName=${encodeURIComponent(sessionName as string)}`
    );
  };

  return (
    <Image
      src={NextArrow}
      alt="next"
      width={29}
      height={29}
      className="mt-52 cursor-pointer rounded-full border-2 border-white p-1 flex mx-auto"
      onClick={handleNext}
    />
  );
};

export default Next;
