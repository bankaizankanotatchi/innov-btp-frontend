import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center h-screen w-full bg-white">
      
      <div className="relative flex items-center justify-center">
        
        {/* Spinner */}
        <div className="absolute w-32 h-32 rounded-full border-4 border-t-[#164D86] border-gray-200 animate-spin"></div>

        {/* Logo */}
        <img
          src="/logo.svg"
          alt="Logo"
          className="w-24 h-24 z-10"
        />

      </div>

    </div>
  );
};

export default Loading;