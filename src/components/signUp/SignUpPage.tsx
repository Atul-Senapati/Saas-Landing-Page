"use client";
import Image from "next/image";
import React from "react";
import FormHeader from "./FormHeader";
import FormBody from "./FormBody";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { LoginLamp } from "../ui/lamp";
import Link from "next/link";

const SignUpPage = () => {
  const router = useRouter();

  const handleSubmit = async (data: { email: string; password: string }) => {
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success("Signup successful! Redirecting to login...");
        router.push("/login");
      } else {
        toast.error("Signup failed. Please try again.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred. Please try again later.");
    }
  };

  return (
    <div className="grid grid-cols-2 -ml-14 bg-slate-950 text-sm overflow-hidden  h-screen font-poppins w-screen">
      <LoginLamp />
      <div className="justify-center items-center flex flex-col gap-2">
        <Image
          src={"/login/PIXIE_font.png"}
          alt="logo"
          width={300}
          height={200}
        />
        <div className="border rounded-lg shadow-cyan-500 shadow-xl bg-slate-900 px-10 py-6 text-center">
          <FormHeader />
          <FormBody onSubmit={handleSubmit} />
          <div className="flex justify-end mt-2">
            <Link
              href="/login"
              className="font-bold text-white text-xs cursor-pointer"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;