import React from "react";

export default function DroneCounter({redDronesCount}) {
  return (
    <div className="bg-[#D9D9D9] rounded-[10px] p-2 w-[130px] flex absolute z-10000000 bottom-20 right-10">
      <span className="rounded-full bg-[#1F2327] text-white w-5 h-5 text-center">
        {redDronesCount}
      </span>
      <h1 className="ml-2">Drone Flying</h1>
    </div>
  );
}
