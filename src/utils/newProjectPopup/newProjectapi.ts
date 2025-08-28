import { toast } from "react-hot-toast";
import { homeEndpoints } from "@/services/apiConnector";

export const buildSweetviz = async (
  email: string,
  projectName: string,
  sessionName: string
) => {
  try {
    const response = await fetch(homeEndpoints.SWEETVIZ_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        projectName,
        sessionName,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      toast.success("Project Report built!");
      return data;
    }
  } catch (error) {
    toast.error("Error in building report");
    console.error("Error in building report", error);
  }
};

export const fetchExcelDetails = async (
  email: string,
  file: File,
  setFileInfo: Function
) => {
  try {
    const formData = new FormData();
    formData.append("email", email);
    formData.append("file", file);

    const response = await fetch(homeEndpoints.GET_EXCEL_API, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      const data = await response.json();
      setFileInfo(data.info);
    }
  } catch (error) {
    console.error("Error:", error);
  }
};
