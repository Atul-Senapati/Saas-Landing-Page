interface CheckboxData {
  [key: string]: string[];
}

interface overviewMenuProps {
  selectedView: string;
  handleMenuClick: (view: string) => void;
  filterResponse: filterResponse;
  promoResponse: SetStateAction<promoResponse[] | undefined>;
  filterOptions: CheckboxData;
  showFilter?: boolean;
}

interface filterResponse {
  KPI_Overview: kpiOverview;
  Quantity: graphDataPattern;
  Revenue: graphDataPattern;
  GROSS_MARGIN: graphDataPattern;
}

interface lineChartProps {
  lineChartData: lineChartDataPattern;
  title: string;
  yAxisData: string;
}

interface waterfallChartProps {
  waterdata: waterfallChartDataPattern;
  choosedKey: string;
  yAxisData: string;
}

type filterOptionsProps = {
  [key: string]: string[];
};

type kpiOverview = {
  [key: string]: string;
};

type graphDataPattern = {
  Waterfall_Data: waterfallChartDataPattern;
  Pie_Chart_Data: pieChartDataPattern;
  Line_Chart_Data: lineChartDataPattern;
};

type kpiOverviewProps = {
  data: filterResponse;
};

type kpiChartsProps = {
  graphData: graphDataPattern;
  yAxisData: string;
};

type upperDistributionByProductDimensionsProps = {
  graphData: graphDataPattern;
  handleUpperSelect: (key: string) => void;
  selectUpperKey: string;
  selectLowerKey: string;
};

type lowerDistributionByProductDimensionsProps = {
  graphData: graphDataPattern;
  handleLowerSelect: (key: string) => void;
  selectUpperKey: string;
  selectLowerKey: string;
};

type lineChartDataPattern = {
  Week: string;
  KPI: string;
  Previous_Year: number;
  Latest_Year: number;
  Holiday: string[];
  // [key:string] : string | number | string[]
}[];

type waterfallChartDataPattern = {
  [key: string]: {
    [key: string]: {
      range: [number, number];
      percent: string;
    };
  }[];
};

type pieChartDataPattern = {
  [key: string]: {
    [key: string]: number;
  };
};

// type lineChartDataPoint = {
//   Week: string;
//   Previous_Year: number;
//   Latest_Year: number;
//   Holiday: string[] | null;
// }

type promoResponse = {
  KPI_Overview: {
    [key: string]: string;
  };
  Promo_Table: {
    [key: string]: string | number;
  }[];
  Promo_Total: {
    [key: string]: number;
  };
  KPI_Promo_Correlation: {
    [key: string]: {
      [key: string]: number;
    };
  };
  Promo_Columns_Correlation: {
    [key: string]: {
      [key: string]: number;
    };
  };
  Stacked_Promo: {
    [key: string]: string | number;
  }[];
};
