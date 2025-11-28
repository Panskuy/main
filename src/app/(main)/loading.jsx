import React from "react";

const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className=" text-sm font-medium animate-pulse tracking-widest">
        Loading...
      </p>
    </div>
  );
};

export default Loading;
