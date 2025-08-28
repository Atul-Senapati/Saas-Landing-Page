import { modelOutputEndpoints } from "../apiConnector";

// modelBuilding Apis
export const getModelProgressData = async () => {
  const response = await fetch(modelOutputEndpoints.MODEL_PROGRESS, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
  });
  if(!response.ok){
    console.log("Cannot get streaming Data")
  }

  return response;
};

export const modelVerify = async (
  email: string,
  projectName: string,
  sessionName: string,
  generatedModelBuildingJSON: object,
  selectedDependentOption: string,
  selectedLevelBaseOption: string
) => {
  const response = await fetch(modelOutputEndpoints.MODEL_VERIFY_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      projectName,
      sessionName,
      modellingBuild: generatedModelBuildingJSON,
      dependentVariable: selectedDependentOption,
      levelBase: selectedLevelBaseOption,
    }),
  });

  return response;
};

export const modelRun = async (
  email: string,
  projectName: string,
  sessionName: string,
  generatedModelBuildingJSON: object,
  selectedDependentOption: string,
  selectedLevelBaseOption: string
) => {
  const response = await fetch(modelOutputEndpoints.MODEL_BUILD_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      projectName,
      sessionName,
      modellingBuild: generatedModelBuildingJSON,
      dependentVariable: selectedDependentOption,
      levelBase: selectedLevelBaseOption,
    }),
  });

  return response;
};

// ModalOutput Apis
export const modelOutput = async (
  email: string,
  projectName: string,
  sessionName: string
) => {
  const response = await fetch(modelOutputEndpoints.MODEL_OUTPUT_DATA_API, {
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

  return response;
};

export const confirmSelection = async (
  email: string,
  projectName: string,
  sessionName: string,
  finalSkuVersion: { sku: string; selectedRun: string }[]
) => {
  const response = await fetch(modelOutputEndpoints.CONFIRM_SELECTION, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      projectName,
      sessionName,
      finalSkuVersion,
    }),
  });
  return response.json();
};

export const createPredictiveDashboard = async (
  email: string,
  projectName: string,
  sessionName: string,
  finalSkuVersion: { sku: string; selectedRun: string }[]
) => {
  const response = await fetch(modelOutputEndpoints.FINAL_VERSION_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      projectName,
      sessionName,
      finalSkuVersion,
    }),
  });
  return response.json();
};


export const modelRerun = async (
  email: string,
  projectName: string,
  sessionName: string,
  levelBase: string,
  motherSku: string
) => {
  const response = await fetch(modelOutputEndpoints.MODEL_RERUN_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      projectName,
      sessionName,
      levelBase,
      motherSku,
    }),
  });

  return response;
};



