import React from "react";
import { Controller, Control } from "react-hook-form";

const InputWithIcon: React.FC<InputWithIconProps> = ({
  name,
  control,
  type,
  placeholder,
  icon,
  error,
}) => (
  <div className="mb-8 relative">
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <input
          {...field}
          type={type}
          placeholder={placeholder}
          className={`w-full px-4 py-2 pr-10 focus:outline-none rounded-md bg-slate-100 ${
            error ? "border-2 border-red-500" : "focus:ring-slate-600 focus:ring-2"
          }`}
        />
      )}
    />
    <div className="absolute inset-y-0 right-0 flex items-center pr-3">
      {icon}
    </div>
    {error && (
      <p className="absolute right-0 text-red-300 text-xs mt-1">{error}</p>
    )}
  </div>
);

export default InputWithIcon;
