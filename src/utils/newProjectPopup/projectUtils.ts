import { toast } from "react-hot-toast";
import { homeEndpoints } from "@/services/apiConnector";

export const submitProject = async (formData: FormData) => {
  try {
    const response = await fetch(homeEndpoints.NEW_PROJECT_API, {
      method: "POST",
      body: formData,
    });
    if (response.ok) {
      toast.success("Project Successfully Created!");
      const data = await response.json();
      return data;
    } else {
      throw new Error(`Failed to create project: ${response.statusText}`);
    }
  } catch (error) {
    console.error("Error:", error);
    toast.error("Project Creation Failed!");
  }
};
