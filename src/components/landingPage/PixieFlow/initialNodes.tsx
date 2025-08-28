import { RiDiscountPercentFill } from "react-icons/ri";
import { HiPresentationChartLine } from "react-icons/hi";
import { MdFileUpload } from "react-icons/md";
import { HiDocumentReport } from "react-icons/hi";
import { HiMiniViewColumns } from "react-icons/hi2";
import { RiBubbleChartFill } from "react-icons/ri";
import { TbChartAreaFilled } from "react-icons/tb";
import { SiGraphite } from "react-icons/si";
import { HiMiniGlobeAlt } from "react-icons/hi2";

import optimizationIcon from "../../../../public/sidebar/optimization.svg";
import kpidashboardIcon from "../../../../public/sidebar/descriptive_dashboard.svg";
import simulationicon from "../../../../public/sidebar/simulation.svg"
import mobelbuildIcon from "../../../../public/sidebar/model_building.svg"
import modelresulticon from "../../../../public/sidebar/model_result.svg"
import predictiveicon from "../../../../public/sidebar/Predictive_Dashboard.svg"

export const initialNodes = [
  {
    id: "horizontal-0",
    sourcePosition: "right",
    type: "upload",
    data: { name: "Upload", job: "Your dataset ", emoji: <MdFileUpload /> },
    position: { x: -150, y: 80 },
    draggable: false,
  },
  {
    id: "teminate-0",
    targetPosition: "bottom",
    type: "report",
    data: {
      name: "Report",
      job: "Dataset analysis",
      emoji: <HiDocumentReport />,
    },
    position: { x: -50, y: -50 },
    draggable: false,
  },
  {
    id: "teminate-1",
    targetPosition: "left",
    type: "dashboard",
    data: { name: "KPI", job: "Dashboard", emoji: <HiPresentationChartLine /> },
    position: { x: 500, y: -150 },
    draggable: false,
  },
  {
    id: "teminate-2",
    targetPosition: "left",
    type: "dashboard",
    data: {
      name: "Promotional",
      job: "Dashboard",
      emoji: <RiDiscountPercentFill />,
    },
    position: { x: 500, y: -95 },
    draggable: false,
  },
  {
    id: "teminate-3",
    targetPosition: "left",
    type: "dashboard",
    data: {
      name: "Competitor",
      job: "Overview",
      emoji: <HiMiniGlobeAlt />,
    },
    position: { x: 500, y: -40 },
    draggable: false,
  },
  {
    id: "horizontal-1",
    sourcePosition: "right",
    targetPosition: "left",
    type: "columnmap",
    data: {
      name: "Column Map",
      job: "Drop to target",
      emoji: <HiMiniViewColumns />,
    },
    position: { x: 50, y: 80 },
    draggable: false,
  },
  {
    id: "horizontal-2",
    sourcePosition: "right",
    targetPosition: "left",
    type: "custom",
    data: { name: "Descriptive", job: "Dashboard", emoji: kpidashboardIcon },
    position: { x: 250, y: -100 },
    draggable: false,
  },
  {
    id: "horizontal-3",
    sourcePosition: "right",
    targetPosition: "left",
    type: "modelbuild",
    data: {
      name: "Model Build",
      job: "Start model run",
      emoji: mobelbuildIcon,
    },
    position: { x: 250, y: 160 },
    draggable: false,
  },
  {
    id: "horizontal-5",
    sourcePosition: "top",
    targetPosition: "left",
    type: "modelbuild",
    data: {
      name: "Model Result",
      job: "view result",
      emoji: modelresulticon,
    },
    position: { x: 500, y: 160 },
    draggable: false,
  },
  {
    id: "horizontal-6",
    sourcePosition: "bottom",
    targetPosition: "top",
    type: "custom",
    data: { name: "Predictive", job: "Dashboard", emoji: predictiveicon },
    position: { x: 600, y: 50 },
    draggable: false,
  },
  {
    id: "horizontal-7",
    sourcePosition: "right",
    targetPosition: "left",
    type: "simulation",
    data: {
      name: "Product Level",
      job: "SKU simulation",
      emoji: simulationicon,
    },
    position: { x: 700, y: 200 },
    draggable: false,
  },
  {
    id: "horizontal-9",
    sourcePosition: "right",
    targetPosition: "left",
    type: "simulation",
    data: {
      name: "Optimization",
      job: "SkU level",
      emoji: optimizationIcon,
    },
    position: { x: 700, y: 270 },
    draggable: false,
  },
  {
    id: "horizontal-8",
    sourcePosition: "right",
    targetPosition: "left",
    type: "dashboard",
    data: {
      name: "ROI & Uplift",
      job: "Dashboard",
      emoji: <RiBubbleChartFill />,
    },
    position: { x: 850, y: 50 },
    draggable: false,
  },
  {
    id: "horizontal-10",
    sourcePosition: "right",
    targetPosition: "left",
    type: "dashboard",
    data: {
      name: "Predictions",
      job: "View",
      emoji: <TbChartAreaFilled />,
    },
    position: { x: 850, y: -5 },
    draggable: false,
  },
  {
    id: "horizontal-11",
    sourcePosition: "right",
    targetPosition: "left",
    type: "dashboard",
    data: {
      name: "Cannibalization",
      job: "view",
      emoji: <SiGraphite />,
    },
    position: { x: 850, y: 105 },
    draggable: false,
  },
];

