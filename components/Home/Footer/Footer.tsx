import React from "react";
import { LuNetwork } from "react-icons/lu";

const Footer = () => {
  return (
    <div className=" mt-16 pt-16 pb-16 bg-gray-200 dark:bg-gray-900">
      <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-10 items-start">
        {/* 1st part */}
        <div className="xl:col-span-2">
          {/* logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-cyan-800 dark:bg-white rounded-full flex items-center justify-center flex-col">
              <LuNetwork className="w-5 h-5 text-white dark:text-black" />
            </div>
            <h1 className="text-cl hidden sm:block md:text-2xl text-cyan-800 dark:text-white font-bold">
              DevHire
            </h1>
          </div>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Assumenda
            debitis laudantium quos mollitia voluptate harum magnam totam enim
            expedita magni.
          </p>
          {/* call */}
          <div className="mt-5">
            <h1 className="lg:text-xl text-base text-gray-700 dark:text-gray-300 font-medium">
              Call Us
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-300 lg:text-lg text-base font-bold">
              +90812514784
            </p>
          </div>
          {/* address */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
            Dhaka Tangail
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Dhaka Tangail Bangladesin
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            example@gmail.com
          </p>
        </div>
        {/* 2nd part */}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            For Candidates
          </h1>
          <p className="footer_link">Browse Jobs</p>
          <p className="footer_link">Browse Categories</p>
          <p className="footer_link">Candidate Dashboard </p>
          <p className="footer_link">Job Alerts </p>
          <p className="footer_link">My Bookmarks</p>
        </div>
        {/* 2cols */}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            For Employers
          </h1>
          <p className="footer_link">Browse Candidates</p>
          <p className="footer_link">Employer Dashboard </p>
          <p className="footer_link">Candidate Dashboard </p>
          <p className="footer_link">ADd Job </p>
          <p className="footer_link">Job Packages </p>
        </div>
        {/* 3cols */}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            About Us
          </h1>
          <p className="footer_link">Job Page </p>
          <p className="footer_link">Job Page Alternative</p>
          <p className="footer_link">Resume Page</p>
          <p className="footer_link">Blog </p>
          <p className="footer_link">Contact</p>
        </div>
        {/* 4cols */}
        <div className="space-y-6">
          <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">
            Helpful Resources
          </h1>
          <p className="footer_link">Site Map </p>
          <p className="footer_link">Tems of Use</p>
          <p className="footer_link">Privacy Center </p>
          <p className="footer_link">Security Center</p>
          <p className="footer_link">Accessiblity Center</p>
        </div>
      </div>
      <div className="pt-16 mt-10 border-t w-[90%] mx-auto border-gray-300 dark:border-gray-800">
        &copy; 2025 webdevwarriors. All Right Reserved.
      </div>
    </div>
  );
};

export default Footer;
