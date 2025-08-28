"use client";
import { useSession } from "next-auth/react";
import { usePathname, useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";

const SessionStatus = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const { status: sessionStatus } = useSession();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === "/landingPage") {
    } else if (sessionStatus === "authenticated" && pathname !== "/home") {
      router.push("/home");
    } else if (sessionStatus === "unauthenticated" && pathname !== "/login")
      router.push("/landingPage");
  }, [sessionStatus, router]);

  if (sessionStatus === "loading") return null;

  return children;
};

export default SessionStatus;
