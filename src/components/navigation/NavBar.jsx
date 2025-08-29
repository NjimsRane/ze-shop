import React from "react";

import Logo from "../utilities/Logo";
import { BiMenu } from "react-icons/bi";

const NavBar = () => {
  return (
    <nav className="flex items-center justify-between">
      <Logo />
      <div className="cursor-pointer">
        {<BiMenu className="text-3xl text-yellow-400" />}
      </div>
    </nav>
  );
};

export default NavBar;
