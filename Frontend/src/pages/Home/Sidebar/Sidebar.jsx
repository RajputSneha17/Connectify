import React, { useState } from "react";
import {
  X,
  AlignJustify,
  UserRound,
  Search,
  Users,
  MessageCircle,
  House,
  CirclePlus
} from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = ({ md, SetMd }) => {
  return (
    <div className="fixed w-64">
      <div
        onClick={(e) => SetMd(!md)}
        className={` fixed cursor-pointer block lg:hidden m-5 w-10 bg-[tomato] text-white px-2 py-1 rounded ${
          md ? "hidden" : "block"
        }`}
      >
        <AlignJustify></AlignJustify>
      </div>
      <div
        className={`p-4 relative  bg-white shadow h-screen sm:w-full
              ${md ? "block" : "hidden"} lg:block`}
      >
        {/* Logo + Heading with only logo-button styled */}
        <div className="flex items-center justify-between h-8">
          <span
            onClick={(e) => SetMd(!md)}
            className="cursor-pointer block lg:hidden bg-[tomato] text-white px-2 py-1 rounded absolute right-3 top-3"
          >
            <X></X>
          </span>
        </div>

        {/* Sidebar Links */}
        <div className="flex pt-5 flex-col mt-4 w-1/1">
          <Link onClick={(e) => SetMd(!md)}
            to="/"
            className="flex pr-30 items-center gap-2 p-2 rounded-md text-[#333] no-underline transition mb-2 hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
          >
            <House></House>
            <span>Feed</span>
          </Link>
          <Link onClick={(e) => SetMd(!md)}
            to="/messages"
            className="flex items-center gap-2 p-2 rounded-md text-[#333] no-underline transition mb-2 hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
          >
            <MessageCircle></MessageCircle>
            <span>Message</span>
          </Link>
          <Link onClick={(e) => SetMd(!md)}
            to="/Connections"
            className="flex items-center gap-2 p-2 rounded-md text-[#333] no-underline transition mb-2 hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
          >
            <Users></Users>
            <span>Connections</span>
          </Link>
          <Link onClick={(e) => SetMd(!md)}
            to="/discover"
            className="flex items-center gap-2 p-2 rounded-md text-[#333] no-underline transition mb-2 hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
          >
            <Search></Search>
            <span>Discover</span>
          </Link>
          <Link onClick={(e) => SetMd(!md)}
            to="/profile"
            className="flex items-center gap-2 p-2 rounded-md text-[#333] no-underline transition mb-2 hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
          >
            <UserRound></UserRound>
            <span>Profile</span>
          </Link>
        </div>

        {/* Create Post Button */}
        <Link onClick={(e) => SetMd(!md)} to="/create-post">
          <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#ffcc70] to-[#ff8c42] border-none text-white font-medium transition hover:brightness-110 rounded cursor-pointer">
            <CirclePlus></CirclePlus>
            <span>Create Post</span>
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
