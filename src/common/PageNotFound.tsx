import React, { useEffect, useState } from "react";
import ContentRenderer from "./ContentRenderer";
import { useSearchParams } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  modelBuildingEndpoints,
  modelOutputEndpoints,
} from "@/services/apiConnector";

interface PageNotFoundProps {
  modelNotBuildCheck?: boolean;
  columnMappingCheck?: boolean;
  finalVersionCreationCheck?: boolean;
  modelRunningCheck?: boolean;
}

const PageNotFound = ({
  columnMappingCheck,
  modelNotBuildCheck,
  finalVersionCreationCheck,
  modelRunningCheck,
}: PageNotFoundProps) => {
  const params = useSearchParams();
  const projectName = params.get("projectName") || "";
  const sessionName = params.get("sessionName") || "";
  const { data: session } = useSession();
  const [flag, setFlag] = useState<string>("displayNoComponent");

  useEffect(() => {
    const checkColumnMappingAndModelAndFinalVersion = async () => {
      if (columnMappingCheck) {
        const columnMappingSuccess = await handleColumnMappingRequest();
        if (!columnMappingSuccess) {
          setFlag("columnMappingContentRenderer");
          return;
        }
      }

      if (modelNotBuildCheck) {
        const modelOutputSuccess = await handleModelOutput();
        if (!modelOutputSuccess) {
          setFlag("modelBuildingContentRenderer");
          return;
        }
      }

      if (finalVersionCreationCheck) {
        const finalVersionExists = await handleCheckPredictiveDashboardExists();
        if (!finalVersionExists) {
          setFlag("finalVersionContentRenderer");
          return;
        }
      }

      if (modelRunningCheck) {
        setFlag("modelRunningContentRenderer");
      }
    };

    checkColumnMappingAndModelAndFinalVersion();
  }, [
    columnMappingCheck,
    modelNotBuildCheck,
    finalVersionCreationCheck,
    modelRunningCheck,
  ]);

  const isColumnMappingDataEmpty = (columnMappingData: any) => {
    return Object.values(columnMappingData).every(
      (value) => Array.isArray(value) && value.length === 0
    );
  };

  const handleColumnMappingRequest = async (): Promise<boolean> => {
    try {
      const res = await fetch(modelBuildingEndpoints.GET_COLUMNMAPPING_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: session?.user?.email || "manish.soni@involead.com",
          projectName,
          sessionName,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (isColumnMappingDataEmpty(data.columnMappingData)) {
          return false;
        }
        return true;
      }
    } catch (error) {
      console.error("Error in fetching column mapping data: ", error);
    }
    return false;
  };

  const handleModelOutput = async (): Promise<boolean> => {
    try {
      const res = await fetch(modelOutputEndpoints.MODEL_OUTPUT_DATA_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: session?.user?.email || "manish.soni@involead.com",
          projectName,
          sessionName,
        }),
      });
      if (res.ok) {
        // If model output is valid and available, return true
        return true; // Model output is valid
      }
    } catch (error) {
      console.error("Error in fetching model output data: ", error);
    }
    return false; // On error or if model is not built, return false
  };

  const handleCheckPredictiveDashboardExists = async (): Promise<boolean> => {
    try {
      const res = await fetch(modelOutputEndpoints.FINAL_VERSION_API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: session?.user?.email || "manish.soni@involead.com",
          projectName,
          sessionName,
        }),
      });

      if (res.ok) {
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("Error in fetching final version data: ", error);
    }
    return false;
  };

  return (
    <>
      {flag === "columnMappingContentRenderer" ? (
        <ContentRenderer
          projectName={projectName}
          sessionName={sessionName}
          title={"Oops!, Column Mapping not completed!"}
          description={
            "Please ensure you have mapped items from Available Columns list before proceeding to the dashboard."
          }
          btnInfo={"Go To Column Mapping"}
          navRoute={"/columnMapping"}
        />
      ) : flag === "modelBuildingContentRenderer" ? (
        <ContentRenderer
          projectName={projectName}
          sessionName={sessionName}
          title={"Oops!, Model Not Built!"}
          description="Sorry, We couldn't find the page. Build at least one model to proceed further."
          btnInfo={"Go to Model Building"}
          navRoute={"/modelBuilding"}
        />
      ) : flag === "finalVersionContentRenderer" ? (
        <ContentRenderer
          projectName={projectName}
          sessionName={sessionName}
          title={"Oops! Final Version Not Created!"}
          description={
            "Sorry, We couldn't find the page. Please ensure to click Build Predictions button on Comparative View Page."
          }
          btnInfo={"Go to Model Result"}
          navRoute={"/modelOutput"}
        />
      ) : flag === "modelRunningContentRenderer" ? (
        <ContentRenderer
          projectName={projectName}
          sessionName={sessionName}
          title={"Your model is running !"}
          description={
            "Your current model run is in progress. Please wait until it's completion to access other projects."
          }
          btnInfo={"Go to Model Building"}
          navRoute={"/modelBuilding"}
        />
      ) : null}
    </>
  );
};

export default PageNotFound;
