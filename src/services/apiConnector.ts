// const BASE_URI = "http://3.84.111.233:5000";

const BASE_URI = process.env.NEXT_PUBLIC_BACKEND_URL;
// console.log("BASE_URI_env: ", BASE_URI_ENV);

if (!BASE_URI) {
  throw new Error("BASE_URI environment variable is not defined");
}

export const homeEndpoints = {
  NEW_PROJECT_API: `${BASE_URI}/newProject`,
  NEW_SESSION_API: `${BASE_URI}/newSession`,
  SWEETVIZ_API: `${BASE_URI}/buildSweetviz`,
  GET_EXCEL_API: `${BASE_URI}/getExcel`,
};

export const columnMappingEndpoints = {
  GET_FILE_HEADER_API: `${BASE_URI}/getFileHeader`,
  GET_COLUMNMAPPING_API: `${BASE_URI}/getColumnMapping`,
  SAVE_COLUMN_MAPPING_API: `${BASE_URI}/saveColumnMapping`,
};

export const dashBoardEndpoints = {
  GET_UNIQUE_VALUE_API: `${BASE_URI}/getUniqueValue`,
  FETCH_DATA_API: `${BASE_URI}/fetch_dataaa`,
  PROMO_FILTER_API: `${BASE_URI}/promofilter-data`,
  PARALLEL_KPI_DATA_API: `${BASE_URI}/parallel-kpi-data`,
  COMPETITOR_VIEW_API: `${BASE_URI}/competitor-view`,
};

export const forgotPasswordEndpoints = {
  EMAIL_VERIFICATION_API: `${BASE_URI}/emailVerify`,
  RESET_PASSWORD_API: `${BASE_URI}/resetPassword`,
  OTP_VERIFY_API: `${BASE_URI}/otpVerify`,
};

export const modelBuildingEndpoints = {
  GET_UNIQUE_VALUES_API: `${BASE_URI}/getUniqueValue`,
  FETCH_DATA_API: `${BASE_URI}/fetch_dataaa`,
  GET_COLUMNMAPPING_API: `${BASE_URI}/getColumnMapping`,
  CREATE_MODELLINGADS_API: `${BASE_URI}/createModellingAds`,
  UPLOAD_CROSS_VARIABLE_API: `${BASE_URI}/uploadCrossVariable`,
};

export const modelOutputEndpoints = {
  MODEL_VERIFY_API: `${BASE_URI}/modelVerify`,
  MODEL_BUILD_API: `${BASE_URI}/modelBuild`,
  MODEL_OUTPUT_DATA_API: `${BASE_URI}/modelOutputData`,
  MODEL_RERUN_API: `${BASE_URI}/modelRerun`,
  CONFIRM_SELECTION: `${BASE_URI}/confirmSelection`,
  FINAL_VERSION_API: `${BASE_URI}/finalversion`,
  MODEL_PROGRESS: `${BASE_URI}/streamModelProgress`,
};

export const optimizedViewEndpoints = {
  OPTIMIZATION_INPUT_DATA_API: `${BASE_URI}/optimizationInput`,
  SKU_MAPPING_API: `${BASE_URI}/uniqueSkuMapping`,
  FETCH_PREDICTIVE_FILTERS_API: `${BASE_URI}/fetchPredictiveFilters`,
  OPTIMIZATION_OUTPUT: `${BASE_URI}/optimizationOutput`,
};

export const predictiveDashboardEndpoints = {
  UNIQUE_SKU_MAPPING_API: `${BASE_URI}/uniqueSkuMapping`,
  FETCH_PREDICTIVE_FILTERS_API: `${BASE_URI}/fetchPredictiveFilters`,
  PREDICTIVE_DATA_API: `${BASE_URI}/predictive-data`,
  ROI_UPLIFT_DATA_API: `${BASE_URI}/roiUplift`,
  CANNIBILIZATION_API: `${BASE_URI}/cannibalization`,
};

export const productLevelViewEndpoints = {
  UNIQUE_SKU_MAPPING_API: `${BASE_URI}/uniqueSkuMapping`,
  FETCH_PREDICTIVE_FILTERS_API: `${BASE_URI}/fetchPredictiveFilters`,
};

export const simulationViewEndpoints = {
  SIMULATION_INPUT_API: `${BASE_URI}/simulationInput`,
  SIMULATION_OUTPUT_API: `${BASE_URI}/simulationOutput`,
};

export const optimizationViewEndpoints = {
  OPTIMIZATION_INPUT_API: `${BASE_URI}/optimizationInput`,
  OPTIMIZATION_OUTPUT_API: `${BASE_URI}/optimizationOutput`,
};

export const verificationEndpoints = {
  EMAIL_VERIFY_API: `${BASE_URI}/emailVerify`,
  RESET_PASSWPORD_API: `${BASE_URI}/resetPassword`,
  OTP_VERIFY_API: `${BASE_URI}/otpVerify`,
};

export const progressStatusEndpoints = {
  PROGRESS_STATUS_API: `${BASE_URI}/progress`,
};

export const homepageEndpoints = {
  ALL_PROJECT_API: `${BASE_URI}/allProjectSession`,
};
