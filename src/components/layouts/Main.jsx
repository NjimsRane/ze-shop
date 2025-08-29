import React from "react";
import { Outlet } from "react-router-dom";

const Main = () => {
  return (
    <main className="bg-[#F5E8C7]">
      <Outlet />
    </main>
  );
};

export default Main;
