import React from "react";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link>
      <img src={logo} alt="logo" className="w-36" />
    </Link>
  );
};

export default Logo;
