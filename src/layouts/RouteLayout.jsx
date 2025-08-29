import React from "react";
import Header from "../components/layouts/Header";
import Footer from "../components/layouts/Footer";
import Main from "../components/layouts/Main";

const RouteLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="grow">
        <Main />
      </div>
      <Footer />
    </div>
  );
};

export default RouteLayout;
