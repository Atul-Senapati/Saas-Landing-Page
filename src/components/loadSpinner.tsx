import React from "react";
import { Hourglass } from "react-loader-spinner";

const LoadSpinner = ({ width, height }: { width: string; height: string }) => {
  return (
    <>
      <Hourglass
        visible={true}
        height={height}
        width={width}
        ariaLabel="color-ring-loading"
        wrapperStyle={{}}
        wrapperClass="color-ring-wrapper"
        colors={["#808080", "#4C4C4C"]}
        // colors={["#808080", "#4C4C4C", "#1A83E4", "#B2B2B2", "#333333"]}
      />
    </>
  );
};

export default LoadSpinner;
