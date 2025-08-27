import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import MapDrone from "./Map";

export default function DroneFlying() {
  const [activeButton, setActiveButton] = useState("drones");
  const [droneData, setDroneData] = useState([]);
  const [selectedDrone, setSelectedDrone] = useState(null);
  useEffect(() => {
    const socket = io("http://localhost:9013", {
      transports: ["polling"],
    });

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("message", (data) => {
      setDroneData((prev) => {
        const prevArray = Array.isArray(prev) ? prev : [];
        const incomingDrone = data?.features?.[0]; // assuming data is a FeatureCollection with 1 feature

        if (!incomingDrone) return prevArray;

        const registration = incomingDrone.properties.registration;

        // Check if this drone already exists in prevArray
        const index = prevArray.findIndex(
          (drone) => drone.properties?.registration === registration
        );

        if (index !== -1) {
          // Drone exists → update it
          const newArray = [...prevArray];
          newArray[index] = incomingDrone;
          return newArray;
        } else {
          // Drone doesn't exist → push it
          return [...prevArray, incomingDrone];
        }
      });
    });

    console.log(droneData, "droneData");
    socket.on("disconnect", () => {
      console.log("Disconnected");
    });

    return () => {
      socket.disconnect();
    };
  }, []);
  console.log(selectedDrone, "selectedDrone");
  return (
    <>
      <div className="flex">
        <div className="bg-[#111111] w-[330px] h-[98vh] absolute top-20 left-38 z-100 overflow-y-scroll overflow-x-hidden scrollbar-hide">
          <div className="text-white font-bold text-[20px] my-6 mx-4 flex justify-between items-center">
            <h1>DRONE FLYING</h1>
            <svg
              className="w-6 h-6 text-[#777777] dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fillRule="evenodd"
                d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm7.707-3.707a1 1 0 0 0-1.414 1.414L10.586 12l-2.293 2.293a1 1 0 1 0 1.414 1.414L12 13.414l2.293 2.293a1 1 0 0 0 1.414-1.414L13.414 12l2.293-2.293a1 1 0 0 0-1.414-1.414L12 10.586 9.707 8.293Z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="flex space-x-6 mx-4">
            <button
              onClick={() => {
                setActiveButton("drones");
              }}
              className={`${
                activeButton === "drones"
                  ? "text-white border-b-4 border-b-[#F9000E]"
                  : "text-[#65717C] pb-2"
              }`}
            >
              Drones
            </button>
            <button
              onClick={() => {
                setActiveButton("history");
              }}
              className={`${
                activeButton === "history"
                  ? "text-white border-b-4 border-b-[#F9000E]"
                  : "text-[#65717C] pb-2"
              }`}
            >
              Flights History
            </button>
          </div>
          {Array.isArray(droneData) &&
            droneData.map((drone, index) => (
              <div
                key={index}
                onClick={() => setSelectedDrone(drone)}
                className={`${
                  selectedDrone?.properties?.serial ===
                  drone?.properties?.serial
                    ? "bg-[#272727]"
                    : "bg-[#111111]"
                } border-b-1 border-b-[#070707] pb-3`}
              >
                <div className="text-white font-bold text-[16px] mt-4 mb-4 mx-4 ">
                  <h1>{drone.properties.Name}</h1>
                </div>
                <div className="text-[#CCCCCC] text-[11px] w-[310px] mx-4 flex items-center">
                  <div className="w-40 mb-3">
                    <span>Serial # </span>
                    <h1 className="font-bold">{drone.properties.serial}</h1>
                  </div>
                  <div className="w-40 mb-3">
                    <span>Pilot </span>
                    <h1 className="font-bold">{drone.properties.pilot}</h1>
                  </div>
                  <div className="w-40 mb-3">
                    <span>Registration #</span>
                    <h1 className="font-bold">
                      {drone.properties.registration}
                    </h1>
                  </div>
                  <div className="w-40 mb-3">
                    <span>Organization </span>
                    <h1 className="font-bold">
                      {drone.properties.organization}
                    </h1>
                  </div>
                  <div className="w-20">
                    <div
                      className={`rounded-full w-[18px] h-[18px] border-1 border-white ${
                        drone.properties.registration.startsWith("SD-B")
                          ? "bg-green-500"
                          : "bg-red-600"
                      }`}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
        </div>
        {droneData.length > 0 && (
          <MapDrone
            drones={droneData}
            setDrones={setDroneData}
            selectedDrone={selectedDrone}
            setSelectedDrone={setSelectedDrone}
          />
        )}
      </div>
    </>
  );
}
