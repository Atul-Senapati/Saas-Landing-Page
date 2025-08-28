
  interface HeaderRowProps {
    modelRuns: string[];
  }

  interface ComparativeTableProps {
    [sku: string]: {
      [modelRun: string]: {
        MAPE: number;
        R_Sq: number;
        "Cannabolize Var Present": "Yes" | "No";
      };
    };
  }
  



