import SideBar from "@/components/SideBar";
import React from "react";

const layout = ({ children }) => {
  return (
    <div className="flex overflow-visible  w-full">
      <SideBar />
      <div className="w-full max-w-[1900px] mx-auto px-2 h-screen">
        {" "}
        {children}
      </div>
    </div>
  );
};

export default layout;
