import { dashBoardEndpoints } from "@/services/apiConnector";
import toast from "react-hot-toast";

export const fetchFilterOptions = async (
  email: any,
  projectName: any,
  sessionName: any
) => {
  try {
    const response = await fetch(dashBoardEndpoints.GET_UNIQUE_VALUE_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        projectName,
        sessionName,
      }),
    });
    if (!response.ok) throw new Error("Error fetching filter options");

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error in fetching filter options: ", error);
    toast.error("Error in fetching filter options ");
  }
};

export const handleBackendRequest = async (
  email: any,
  projectName: any,
  sessionName: any,
  updated: any
) => {
  try {
    const res = await fetch(dashBoardEndpoints.FETCH_DATA_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        projectName,
        sessionName,
        updated,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      return data;
    }
  } catch (error) {
    console.error("Error in fetching filtered data: ", error);
    toast.error("Error in fetching filtered data");
  }
};

export const fetchPromoFilterData = async (
  email: any,
  projectName: any,
  sessionName: any,
  debounceCheckbox: any,
  filterOptions: any
) => {
  if (filterOptions) {
    try {
      const response = await fetch(dashBoardEndpoints.PROMO_FILTER_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          projectName,
          sessionName,
          debounceCheckbox,
          filters: filterOptions,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        throw new Error("Error fetching promo filter data");
      }
    } catch (error) {
      console.error("Error in fetching promo filter data: ", error);
      toast.error("Error fetching promo filter data.");
    }
  }
};

export const fetchParallelKpiData = async (
  email: any,
  projectName: any,
  sessionName: any,
  debounceCheckbox: any,
  filterOptions: any
) => {
  if (filterOptions) {
    try {
      const response = await fetch(dashBoardEndpoints.PARALLEL_KPI_DATA_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          projectName,
          sessionName,
          debounceCheckbox,
          filters: filterOptions,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        return data;
      } else {
        throw new Error("Error fetching parallel KPI data");
      }
    } catch (error) {
      console.error("Error in fetching parallel KPI data: ", error);
      toast.error("Error fetching parallel KPI data.");
    }
  }
};
