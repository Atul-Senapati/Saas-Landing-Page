import { toast } from "react-hot-toast";
import {
  optimizationViewEndpoints,
  productLevelViewEndpoints,
  simulationViewEndpoints,
} from "../apiConnector";

export const fetchSimulationInput = async (
  email: string | null,
  projectName: string | null,
  sessionName: string | null
) => {
  try {
    const response = await fetch(simulationViewEndpoints.SIMULATION_INPUT_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, projectName, sessionName }),
    });

    if (!response.ok) throw new Error("Error fetching simulation input");
    return await response.json();
  } catch (error) {
    console.error("Error fetching simulation input:", error);
    toast.error("Error fetching simulation input.");
  }
};

export const fetchOptimizationInput = async (
  email: string | null,
  projectName: string | null,
  sessionName: string | null,
  dateRange: string
) => {
  try {
    const response = await fetch(
      optimizationViewEndpoints.OPTIMIZATION_INPUT_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, projectName, sessionName, dateRange }),
      }
    );

    if (!response.ok) throw new Error("Error fetching optimization input");
    return await response.json();
  } catch (error) {
    console.error("Error fetching optimization input:", error);
    toast.error("Error fetching optimization input.");
  }
};

export const fetchFilterOptions = async (
  email: string | null,
  projectName: string | null,
  sessionName: string | null
) => {
  try {
    const response = await fetch(
      productLevelViewEndpoints.UNIQUE_SKU_MAPPING_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, projectName, sessionName }),
      }
    );

    if (!response.ok) throw new Error("Error fetching filter options");
    return await response.json();
  } catch (error) {
    console.error("Error fetching filter options:", error);
    toast.error("Error fetching filter options.");
  }
};

export const fetchPredictiveFilters = async (
  email: string | null,
  projectName: string | null,
  sessionName: string | null,
  updated: any
) => {
  try {
    const response = await fetch(
      productLevelViewEndpoints.FETCH_PREDICTIVE_FILTERS_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, projectName, sessionName, updated }),
      }
    );

    if (!response.ok) throw new Error("Error fetching predictive filters");
    return await response.json();
  } catch (error) {
    console.error("Error fetching predictive filters:", error);
    toast.error("Error fetching predictive filters.");
  }
};

export const sendSimulationOutput = async (
  email: string | null,
  projectName: string | null,
  sessionName: string | null,
  simulationInput: any
) => {
  try {
    const response = await fetch(
      simulationViewEndpoints.SIMULATION_OUTPUT_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
          simulationInput,
        }),
      }
    );

    if (!response.ok) throw new Error("Error sending simulation output");
    return await response.json();
  } catch (error) {
    console.error("Error sending simulation output:", error);
    toast.error("Error sending simulation output.");
  }
};

export const sendOptimizationOutput = async (
  email: string | null,
  projectName: string | null,
  sessionName: string | null,
  optimizationInput: any,
  toggleSelection: any
) => {
  try {
    const response = await fetch(
      optimizationViewEndpoints.OPTIMIZATION_OUTPUT_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
          optimizationInput,
          toggleSelection,
        }),
      }
    );

    if (!response.ok) throw new Error("Error sending optimization output");
    return await response.json();
  } catch (error) {
    console.error("Error sending optimization output:", error);
    toast.error("Error sending optimization output.");
  }
};
