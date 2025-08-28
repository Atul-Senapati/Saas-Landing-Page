"use client";
import { useSearchParams } from "next/navigation";
import { createContext, useContext, useState, ReactNode } from "react";

interface DashboardContextType {
  globalState: {
    positionHandler: string;
    upperDropValue: string;
    lowerDropValue: string;
    predictiveVariables: any;
    cannibalizationVariables: string;
    competitorVariables: string;
    priceDodToggle: string;
    volumeRevenueToggle: string;
    boxPlotDropDown: string;
  };
  setGlobalState: React.Dispatch<React.SetStateAction<DashboardState>>;
  pixieModalProgress: Boolean;
  setPixieModalProgress: React.Dispatch<React.SetStateAction<Boolean>>;
}

interface DashboardState {
  positionHandler: string;
  upperDropValue: string;
  lowerDropValue: string;
  predictiveVariables: any;
  cannibalizationVariables: string;
  competitorVariables: string;
  priceDodToggle: string;
  volumeRevenueToggle: string;
  boxPlotDropDown: string;
}

interface DashboardContextProviderProps {
  children: ReactNode;
}

export const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined
);

export const useDashboardContext = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("DashboardContext is not provided");
  }
  return context;
};

export const DashboardContextProvider = ({
  children,
}: DashboardContextProviderProps) => {
  const [globalState, setGlobalState] = useState<DashboardState>({
    positionHandler: "",
    upperDropValue: "",
    lowerDropValue: "",
    predictiveVariables: "",
    cannibalizationVariables: "",
    competitorVariables: "",
    priceDodToggle: "Price",
    volumeRevenueToggle: "Volume",
    boxPlotDropDown: "",
  });
  const param = useSearchParams();
  const [pixieModalProgress, setPixieModalProgress] = useState<Boolean>(
    param?.get("modelStatus") == "true" || false
  );

  return (
    <DashboardContext.Provider
      value={{
        globalState,
        setGlobalState,
        pixieModalProgress,
        setPixieModalProgress,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
