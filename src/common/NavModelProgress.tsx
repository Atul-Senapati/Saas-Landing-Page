import React, { useState,useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RiTimerFlashFill } from "react-icons/ri";
import { IoTimeSharp } from "react-icons/io5";
// import { PiSpeedometerFill } from "react-icons/pi";
import { useRouter, useSearchParams } from "next/navigation";
import "./circularSpinner.css";

const NavModelProgress = ({ modelRunning, progress, completedModel }: any) => {
  const findPercentageCompletion =
    (progress?.tasks_done.length / progress?.total_tasks) * 100;

  return (
    <div className="z-30">
      <FlyoutLink href="#" FlyoutContent={ModelStatusData} progress={progress}>
        {modelRunning && (
          <div className="relative  text-sm gap-3 w-[14rem] h-8 m-1 flex justify-around items-center rounded-md bg-gradient-to-b from-slate-500 via-slate-600 to-slate-600 text-white cursor-pointer">
            <div
              className="absolute top-0 left-0 h-full rounded-md transition-[width] duration-500 ease-in-out"
              style={{
                width: `${progress ? findPercentageCompletion.toFixed(0) : 100}%`,
                backgroundImage: `${completedModel ? "linear-gradient(to right, #15803d, #16a34a)" : "linear-gradient(to right, #c2410c, #f97316)"} `,
              }}
            ></div>

            <div className="relative z-10 flex justify-center items-center font-bold text-base bg-green-600">
              {completedModel ? "Build Completed" : "Processing Model"}
            </div>
            <div className="relative z-10 flex-col gap-2 flex items-center justify-center">
              <div className="font-bold text-xl">
                {progress ? findPercentageCompletion.toFixed(0) : 0}%
              </div>
            </div>
          </div>
        )}
      </FlyoutLink>
    </div>
  );
};

const FlyoutLink = ({
  children,
  href,
  FlyoutContent,
  progress,
}: {
  children: React.ReactNode;
  href: string;
  FlyoutContent: React.ElementType;
  progress: any;
}) => {
  const [open, setOpen] = useState(false);
  const showFlyout = FlyoutContent && open;

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="relative w-fit h-fit cursor-pointer z-50"
    >
      <div className="relative text-white">{children}</div>
      <AnimatePresence>
        {showFlyout && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            style={{ translateX: "-50%" }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute left-0 top-12 bg-slate-900 text-white"
          >
            <FlyoutContent progress={progress} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ModelStatusData = ({ progress }: { progress: any }) => {
  const router = useRouter();
  const params = useSearchParams();
  // if(progress){}
  const findPercentageCompletion =
    (progress?.tasks_done.length / progress?.total_tasks) * 100;

  function formatTime(timeString: string) {
    if (timeString === "00:00") return "00:00";
    if (!timeString) return "00:00";
    const timeParts = timeString.split(":");

    const minutes = timeParts[1];
    const seconds = timeParts[2].split(".")[0];

    return `${minutes}:${seconds}`;
  }

  function formatSecondsToMinutes(seconds: number) {
    const flooredSeconds = Math.floor(seconds);
    const minutes = Math.floor(flooredSeconds / 60);

    const remainingSeconds = flooredSeconds % 60;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;

    const formattedSeconds =
      remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds;

    return `${formattedMinutes}:${formattedSeconds}`;
  }

  function calculateTotalMinutes(timeTaken: string) {
    if (timeTaken === "00:00") return 1;
    if (!timeTaken) return 1;

    const [hours, minutes, seconds] = timeTaken.split(":");
    let wholeSeconds = "0";
    let milliseconds = "0";

    if (seconds) {
      [wholeSeconds, milliseconds] = seconds.split(".") ?? ["0", "0"];
    }

    const totalMinutes =
      parseInt(hours || "0", 10) * 60 + // Convert hours to minutes
      parseInt(minutes || "0", 10) + // Add minutes
      (parseInt(wholeSeconds || "0", 10) +
        parseFloat(`0.${milliseconds || "0"}`)) /
        60; // Convert seconds to minutes

    return totalMinutes;
  }

  return (
    <div className="absolute space-y-2 w-[20rem] bg-white h-[14rem] left-1/2 top-0 right-0 p-2 drop-shadow-2xl rounded-lg text-xs">
      <div className="border-b border-slate-800 w-full text-slate-900 font-semibold">
        Model Status
      </div>
      <div className="flex space-x-4">
        <div className="ml-4">
          <div className="loaders text-right text-lg font-extrabold flex justify-center items-center">
            <span style={{ color: "#ea580c" }}>
              {progress ? findPercentageCompletion.toFixed(0) : 0}%
            </span>
          </div>
          <div className="flex flex-col justify-center items-center mt-2">
            <p className="font-extrabold" style={{ color: "#ea580c" }}>
              {progress && progress.tasks_done.length} out of&nbsp;
              {progress && progress.total_tasks}
            </p>
            <p className="text-slate-700 font-extrabold">Skus Built</p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-start gap-y-2">
          <div className="flex space-x-0.5 text-slate-700">
            <RiTimerFlashFill className="text-xl " />
            {progress && (
              <span className="font-semibold">
                Time Spent:&nbsp; <span>{formatTime(progress.time_taken)}</span>
              </span>
            )}
          </div>
          <div className="flex space-x-0.5 text-slate-700">
            <IoTimeSharp className="text-xl" />
            {progress && (
              <span className="font-semibold">
                Est. Completion Time:&nbsp;{" "}
                <span>
                  {formatSecondsToMinutes(progress.estimate_to_complete)}
                </span>
              </span>
            )}
          </div>
          <div className="flex space-x-0.5 text-slate-700">
            <IoTimeSharp className="text-xl" />
            {progress && (
              <span className="font-semibold">
                Avg. Speed:&nbsp;
                <span>
                  {progress &&
                    (
                      progress.tasks_done.length /
                      calculateTotalMinutes(progress.time_taken)
                    ).toFixed(0)}
                  skus/min
                </span>
              </span>
            )}
          </div>
        </div>
      </div>
      <button onClick={() => router.push(
          `/modelOutput?projectName=${encodeURIComponent(
            params.get("projectName") as string
          )}&sessionName=${encodeURIComponent(
            params.get("sessionName") as string
          )}`
        )} className=" w-full text-slate-100  text-lg p-1 font-semibold rounded-lg" style={{backgroundColor:"#ea580c"}}>View Result</button>
    </div>
  );
};

export default NavModelProgress;
