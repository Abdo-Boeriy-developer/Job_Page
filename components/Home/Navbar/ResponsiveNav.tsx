"use client";
import React, { useState } from "react";
import Navbar from "./Navbar";
import MobileNav from "./MobileNav";

const ResponsiveNav = () => {
  const [showNav, setShowNav] = useState<boolean>(false);
  const openNavHanlder = () => setShowNav(true);
  const closeNavHanlder = () => setShowNav(false);
  return (
    <>
      <Navbar openNav={openNavHanlder} />
      <MobileNav showNav={showNav} closeNav={closeNavHanlder} />
    </>
  );
};

export default ResponsiveNav;
