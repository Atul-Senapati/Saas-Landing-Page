import React, { FC } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePasswordVisibility } from "@/hooks/usePasswordVisibility";
import InputWithIcon from "./InputWithIcon";

const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .regex(/[A-Z]/, "Password must include an uppercase letter")
    .regex(/[a-z]/, "Password must include a lowercase letter")
    .regex(/[0-9]/, "Password must include a number"),
});

const FormBody: FC<{ onSubmit: (data: FormValues) => void }> = ({ onSubmit }) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const { isVisible, toggleVisibility } = usePasswordVisibility();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputWithIcon
        name="email"
        control={control}
        type="text"
        placeholder="Email*"
        icon={<MdOutlineEmail className="text-slate-900 w-4 h-4" />}
        error={errors.email?.message}
      />

      <div className="mb-8 relative">
        <InputWithIcon
          name="password"
          control={control}
          type={isVisible ? "text" : "password"}
          placeholder="Password*"
          icon={
            <div className="cursor-pointer" onClick={toggleVisibility}>
              {isVisible ? (
                <FaEye className="text-slate-900" />
              ) : (
                <FaEyeSlash className="text-slate-900" />
              )}
            </div>
          }
          error={errors.password?.message}
        />
      </div>

      <div className="flex items-center justify-between">
        <button
          type="submit"
          className="w-full bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 rounded-md"
        >
          Sign Up
        </button>
      </div>
    </form>
  );
};

export default FormBody;