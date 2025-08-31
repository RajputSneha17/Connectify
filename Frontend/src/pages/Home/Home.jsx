import React, { useState } from "react";
import Sidebar from "./Sidebar/Sidebar";
import Message from "./Message/Message";
import Main from "./Main/Main";
import Navbar from "../../layout/Navbar";

const Home = () => {
  const [md, SetMd] = useState(false);

  return (
    <>
      {/* Navbar */}
      <div className="fixed top-0 left-0  h-16 bg-white z-50 flex items-center ">
        <Navbar />
      </div>

      {/* Page Layout */}
      <div className="flex ">
        {" "}
        {/* pt-16 -> navbar ki height ka space */}
        {/* Sidebar (Desktop) */}
        <div>
          <Sidebar md={md} SetMd={SetMd} />
        </div>
        {/* Main Content + Right Side */}
        <div className="flex-1 lg:ml-64 flex">
          {/* Main Section */}
          <div className="flex-1 min-h-screen p-4 bg-gray-50">
            <Main md={md} />
          </div>

          {/* Right Section */}
          {/* Right Section */}
          <div className="hidden xl:block xl:w-96 min-h-screen p-4 bg-gray-100">
            <Message />
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
