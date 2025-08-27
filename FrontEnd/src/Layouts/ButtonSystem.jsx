import React from "react";
import { useNavigate } from "react-router-dom";

export default function ButtonSystem({ children, ...props }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(props.link)}
      className={`${
        props.active
          ? "bg-[#272727] w-full h-[90px] border-l-4 border-l-[#F9000E] p-0"
          : "h-[90px]"
      } flex flex-col justify-center items-center mt-10`}
    >
      {children}
      <button
        className={`mt-1 text-[15px] ${
          props.active ? "text-white" : "text-[#65717C]"
        }`}
      >
        {props.name}
      </button>{" "}
    </div>
  );
}
