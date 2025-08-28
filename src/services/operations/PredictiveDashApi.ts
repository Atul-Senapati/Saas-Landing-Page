import { toast } from "react-hot-toast";
import { predictiveDashboardEndpoints } from "../apiConnector";

export const fetchFilterOptions = async (
  email: any,
  projectName: any,
  sessionName: any
) => {
  try {
    const response = await fetch(
      predictiveDashboardEndpoints.UNIQUE_SKU_MAPPING_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
        }),
      }
    );
    if (!response.ok) throw new Error("Error fetching filter options");
    const data = await response.json();
    delete data.Mother_SKU;
    return data;
  } catch (error) {
    console.error("Error in fetching filter options: ", error);
    toast.error("Error fetching filter options.");
  }
};

export const fetchBackendData = async (
  email: any,
  projectName: any,
  sessionName: any,
  updated: any
) => {
  try {
    const response = await fetch(
      predictiveDashboardEndpoints.FETCH_PREDICTIVE_FILTERS_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
          updated,
        }),
      }
    );
    if (response.ok) {
      return await response.json();
    }
    throw new Error("Error fetching filtered options data");
  } catch (error) {
    console.error("Error in fetching filtered options data: ", error);
    toast.error("Error fetching filtered options data.");
  }
};

export const fetchPredictiveData = async (
  email: any,
  projectName: any,
  sessionName: any,
  debounceCheckbox: any
) => {
  try {
    const response = await fetch(
      predictiveDashboardEndpoints.PREDICTIVE_DATA_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
          debounceCheckbox,
        }),
      }
    );
    if (response.ok) {
      return await response.json();
    }
    throw new Error("Error fetching predictive data");
  } catch (error) {
    console.error("Error in fetching predictive data: ", error);
    toast.error("Error fetching predictive data.");
  }
};

export const fetchROIUpliftData = async (
  email: any,
  projectName: any,
  sessionName: any,
  debounceCheckbox: any
) => {
  try {
    const response = await fetch(
      predictiveDashboardEndpoints.ROI_UPLIFT_DATA_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
          debounceCheckbox,
        }),
      }
    );
    if (response.ok) {
      return await response.json();
    }
    throw new Error("Error fetching ROI uplift data");
  } catch (error) {
    console.error("Error in fetching ROI uplift data: ", error);
    toast.error("Error fetching ROI uplift data.");
  }
};

export const fetchCannibalizationData = async (
  email: any,
  projectName: any,
  sessionName: any,
  debounceCheckbox: any
) => {
  try {
    const response = await fetch(
      predictiveDashboardEndpoints.CANNIBILIZATION_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          projectName,
          sessionName,
          debounceCheckbox,
        }),
      }
    );
    if (response.ok) {
      return await response.json();
    }
    throw new Error("Error fetching cannibalization data");
  } catch (error) {
    console.error("Error in fetching cannibalization data: ", error);
    toast.error("Error fetching cannibalization data.");
  }
};
