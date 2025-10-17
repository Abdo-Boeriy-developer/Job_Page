"use client";
import React, { useEffect } from "react";
import Hero from "./Hero/Hero";
import Category from "./Category/Category";
import Job from "./Job/Job";
import TopCompany from "./TopCompany/TopCompany";
import Info from "./Info/Info";
import Price from "./Price/Price";
import Review from "./Review/Review";
import AOS from "aos";
import "aos/dist/aos.css"; //
const Home = () => {
  useEffect(() => {
    const initeAOS = async () => {
      await import("aos");
      AOS.init({
        duration: 1000,
        easing: "ease",
        once: true,
        anchorPlacement: "top-bottom",
      });
    };
    initeAOS();
  }, []);

  return (
    <div className="overflow-hidden ">
      <Hero />
      <Category />
      <Job />
      <TopCompany />
      <Info />
      <Price />
      <Review />
    </div>
  );
};

export default Home;

// localhost:3000
// localhost:3000/about
// localhost:3000/about/team
// localhost:3000/about/team/10
