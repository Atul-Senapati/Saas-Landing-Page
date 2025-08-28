import React, { useCallback } from "react";
import {
  Background,
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import CustomNode from "./NodesUI/CustomNode";
import DashBoardNode from "./NodesUI/DashBoardNode";
import SimulateNode from "./NodesUI/SimulateNode";
import ModelLabel from "./NodesUI/ModelLabel";
import { initialNodes } from "./initialNodes";
import { initialEdges } from "./initialEdges";
import ModelBuildNode from "./NodesUI/ModelBuildNode";
import UploadNode from "./NodesUI/UploadNode";
import ReportNode from "./NodesUI/ReportNode";
import ColumnMapNode from "./NodesUI/ColumnMapNode";
import { motion } from "framer-motion";
import * as variants from "@/lib/MotionVariants";
import GradientText from "@/utils/GradientText";

const nodeTypes = {
  custom: CustomNode,
  dashboard: DashBoardNode,
  simulation: SimulateNode,
  modelbuild: ModelBuildNode,
  upload: UploadNode,
  report: ReportNode,
  columnmap: ColumnMapNode,
};
const edgeTypes = {
  modellabel: ModelLabel,
};

const FlowDiagram = () => {
  const [nodes, _, onNodesChange] = useNodesState<any>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const onConnect = useCallback(
    (params: any) => setEdges((els) => addEdge(params, els)),
    []
  );

  return (
    <div className="bg-slate-900 text-white py-16">
      {/* Section Title */}
      <motion.div
        variants={variants.staggerContainer}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="text-center mb-12 container mx-auto max-w-screen-2xl w-10/12 md:w-3/4"
      >
        <motion.h2
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-4xl  font-bold mb-4"
        >
          Enhanced User Flow with <GradientText text="Architecture Design" />
        </motion.h2>
        <motion.p
          variants={variants.fadeInUp}
          initial="start"
          whileInView="end"
          viewport={{ once: true }}
          className="text-slate-400 text-lg"
        >
          Unlock powerful strategies with a comprehensive architecture guide,
          exploring the best practices and innovative approaches to optimizing
          website navigation and structure for maximum efficiency
        </motion.p>
      </motion.div>
      <motion.div
        variants={variants.fadeInUp}
        initial="start"
        whileInView="end"
        viewport={{ once: true }}
        className="h-[80vh]   bg-slate-900 gradient-to-t from-slate-950 to-slate-900 max-w-full"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          edgeTypes={edgeTypes}
          nodeTypes={nodeTypes}
          fitView
          panOnDrag={false}
          fitViewOptions={{ padding: 0.2 }}
          zoomOnScroll={false}
          // attributionPosition="bottom-left"
          proOptions={{ hideAttribution: true }}

        // style={{ backgroundColor: "#F7F9FB" }}
        >
          {/* <Controls /> */}
          <Background />
        </ReactFlow>
      </motion.div>
    </div>
  );
};

export default FlowDiagram;
