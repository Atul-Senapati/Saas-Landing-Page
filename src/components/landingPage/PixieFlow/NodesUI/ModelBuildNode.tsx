import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import Image from "next/image";

function ModelBuildNode({ data }) {
  return (
    <div className="">
      <div className="group relative w-fit  ">
        <button className="relative z-0 rounded-lg bg-gradient-to-br from-indigo-500 to-rose-500 p-0.5 ">
          <div className="block  rounded-md  bg-slate-950 px-3 py-2 font-semibold text-slate-200 duration-300  group-active:bg-slate-950/80">
            <div className="flex justify-center items-center">
              <div className="rounded-full p-2 w-8 h-8 flex justify-center items-center bg-gradient-to-br from-indigo-500 to-rose-500 ">
                <Image src={data.emoji} sizes="auto" alt="icon" />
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
        <span className="pointer-events-none absolute -inset-2 -z-10 transform-gpu rounded-2xl bg-gradient-to-br from-indigo-500 to-rose-500 opacity-30 blur-xl "></span>
      </div>
      <Handle
        type="target"
        position={Position.Left}
        className="w-16 !bg-indigo-700"
      />
      {data.name === "Model Result" ? (
        <Handle
          type="source"
          position={Position.Top}
          className="w-16 !bg-rose-500"
        />
      ) : (
        <Handle
          type="source"
          position={Position.Right}
          className="w-16 !bg-rose-500"
        />
      )}
    </div>
  );
}

export default memo(ModelBuildNode);
