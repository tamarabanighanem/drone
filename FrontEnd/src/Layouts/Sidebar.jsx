import React, { useState } from "react";
import ButtonSystem from "./ButtonSystem";
import SVG from "react-inlinesvg";


export default function Sidebar() {
  const [buttonClicked, setButtonClicked] = useState(1);

  return (
      <div className="bg-[#111111] w-[130px] h-[92vh] flex flex-col items-center mt-10 ">
        {" "}
        <ButtonSystem
          link="/"
          onClick={() => {
            setButtonClicked(1);
          }}
          name="DASHBOARD"
          icon="./Icon/dashboard-svgrepo-com-2.svg"
          content="Dashboard"
          active={buttonClicked === 1}
        >
          <div
            onClick={() => setButtonClicked(1)}
            style={{
              color: buttonClicked === 1 ? "white" : "#65717C",
            }}
          >
            <SVG
              width="22"
              height="22"
              src="./Icon/dashboard-svgrepo-com-2.svg"
              preProcessor={(code) =>
                code.replace(/fill=".*?"/g, 'fill="currentColor"')
              }
            />
          </div>
        </ButtonSystem>{" "}
        <ButtonSystem
          link="drone"
          onClick={() => {
            setButtonClicked(2);
          }}
          name="MAP"
          icon="./Icon/dashboard-svgrepo-com-2.svg"
          active={buttonClicked === 2}
        >
          <div
            onClick={() => setButtonClicked(2)}
            style={{
              color: buttonClicked === 2 ? "white" : "#65717C",
            }}
          >
            <SVG
              width="22"
              height="22"
              src="./Icon/location-svgrepo-com-2.svg"
              preProcessor={(code) =>
                code.replace(/fill=".*?"/g, 'fill="currentColor"')
              }
            />
          </div>
        </ButtonSystem>
      </div>

  
  );
}
