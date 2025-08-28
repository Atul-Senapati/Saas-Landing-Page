import { useState } from "react";

export const usePasswordVisibility = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = () => {
    setIsVisible((prevState) => !prevState);
  };

  return { isVisible, toggleVisibility };
};