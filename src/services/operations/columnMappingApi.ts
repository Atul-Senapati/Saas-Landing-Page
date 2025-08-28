import { columnMappingEndpoints } from "../apiConnector";

export const handleItems = async ({
  cards,
  columns,
  singleEntryKeys,
  setShowElementRestriction,
  setRedirectToDashboard,
  setLoading,
  session,
  projectName,
  sessionName,
  fileName,
}: HandleItemsParams) => {
  setLoading(true);

  const updatedColumns = cards.reduce(
    (acc, entry) => {
      if (!acc[entry.column]) acc[entry.column] = [];
      acc[entry.column].push(entry.title);
      return acc;
    },
    { ...columns }
  );

  const columnSets = [
    { priceKey: "CP1", quantityKey: "CQ1", dodKey: "CDOD1" },
    { priceKey: "CP2", quantityKey: "CQ2", dodKey: "CDOD2" },
    { priceKey: "CP3", quantityKey: "CQ3", dodKey: "CDOD3" },
    { priceKey: "CP4", quantityKey: "CQ4", dodKey: "CDOD4" },
    { priceKey: "CP5", quantityKey: "CQ5", dodKey: "CDOD5" },
  ];

  updatedColumns["Competitor Price Variable"] = columnSets.reduce(
    (acc: any, { priceKey, quantityKey, dodKey }) => {
      const maxLength = Math.max(
        updatedColumns[priceKey]?.length || 0,
        updatedColumns[quantityKey]?.length || 0,
        updatedColumns[dodKey]?.length || 0
      );

      for (let i = 0; i < maxLength; i++) {
        acc.push([
          updatedColumns[priceKey]?.[i] || null,
          updatedColumns[quantityKey]?.[i] || null,
          updatedColumns[dodKey]?.[i] || null,
        ]);
      }
      return acc;
    },
    []
  );

  const hasSingleEntryColumns = singleEntryKeys.every(
    (key) => updatedColumns[key]?.length === 1
  );

  if (!hasSingleEntryColumns) {
    setShowElementRestriction(true);
    setRedirectToDashboard(false);
    setLoading(false);
    return;
  }

  const isMappingSaved = await saveColumnMapping({
    session,
    projectName,
    sessionName,
    fileName,
    result: updatedColumns,
  });

  if (isMappingSaved) {
    setRedirectToDashboard(true);
  }
  setLoading(false);
};

export const saveColumnMapping = async ({
  session,
  projectName,
  sessionName,
  fileName,
  result,
}: SaveColumnMappingParams): Promise<boolean> => {
  try {
    const response = await fetch(
      columnMappingEndpoints.SAVE_COLUMN_MAPPING_API,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: session?.user?.email,
          projectName,
          sessionName,
          fileName,
          columnMapping: result,
        }),
      }
    );
    return response.ok;
  } catch (error) {
    console.error("Error saving column mapping:", error);
    return false;
  }
};
