import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";

function DashBoardNode({ data }) {
  return (
        <div>
          <div className="group relative w-fit  ">
            <button className="relative z-0 rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 p-0.5 ">
              <div className="block  rounded-md  bg-slate-950 px-3 py-2 font-semibold text-slate-200 duration-300  group-active:bg-slate-950/80">
                <div className="flex justify-center items-center">
                  <div className="rounded-full w-6 h-6 flex justify-center items-center bg-gradient-to-br from-indigo-500 to-fuchsia-500 ">
                    {data.emoji}
                  </div>
                  <div className="ml-2 text-left">
                    <div className="text-xs font-bold">{data.name}</div>
                    <p className="text-gray-500 text-[8px] leading-tight">
                       {data.job}
                    </p>
                  </div>
                </div>
              </div>
            </button>
            <span className="pointer-events-none absolute -inset-2 -z-10 transform-gpu rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 opacity-30 blur-xl "></span>
          </div>
    
          <Handle
            type="target"
            position={Position.Left}
            className="w-16 !bg-indigo-700"
          />
          {/* <Handle
            type="source"
            position={Position.Bottom}
            className="w-16 !bg-teal-500"
          /> */}
        </div>
  );
}

export default memo(DashBoardNode);
