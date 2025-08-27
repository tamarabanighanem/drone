import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-[#0B0B0B] h-[72px] border-gray-200 dark:bg-gray-900">
      <div className=" flex flex-wrap items-center justify-between  p-4">
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <img
            src="./Icon/logo.svg"
            className="h-8"
            alt="Flowbite Logo"
            width={"147.64px"}
            height={"25.23px"}
          />
        </a>
        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
        <div className="hidden w-full md:block md:w-auto">
          <ul className=" flex flex-col p-4 md:p-0 mt-4 border  rounded-lg  md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0  dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li className="mr-4">
              <img
                src="./Icon/capture-svgrepo-com.svg"
                className="h-8"
                alt="Flowbite Logo"
                width={"26px"}
                height={"26.02px"}
              />
            </li>
            <li className="mr-4">
              <img
                src="./Icon/language-svgrepo-com.svg"
                className="h-8"
                alt="Flowbite Logo"
                width={"26px"}
                height={"26.02px"}
              />
            </li>
            <li className="mr-4">
              <img
                src="./Icon/bell.svg"
                className="h-8"
                alt="Flowbite Logo"
                width={"26px"}
                height={"26.02px"}
              />
            </li>
            <div className="border-[1px] border-[#3C4248] mr-4"></div>
            <div className="text-[#F9F9F9]  ">
              <div className="flex">
                {" "}
                <h2>Hello,</h2>
                <h2 className="font-bold ml-1"> Mohammed Omar</h2>
              </div>
              <div>
                {" "}
                <h2 className="text-[#748AA1]">Technical Support</h2>
              </div>
            </div>
            {/* <li>
              <a
                href="#"
                className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                Pricing
              </a>
            </li> */}
            {/* <li>
              <a
                href="#"
                className="block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
              >
                Contact
              </a>
            </li> */}
          </ul>
        </div>
      </div>
    </nav>
  );
}
