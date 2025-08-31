import React, { useRef } from "react";
import Post from "../Post/Post";

const people = [
  { name: "Aarav Sharma", img: "https://randomuser.me/api/portraits/men/12.jpg" },
  { name: "Priya Verma", img: "https://randomuser.me/api/portraits/women/45.jpg" },
  { name: "Rohan Singh", img: "https://randomuser.me/api/portraits/men/33.jpg" },
  { name: "Ishita Mehra", img: "https://randomuser.me/api/portraits/women/28.jpg" },
  { name: "Kabir Malhotra", img: "https://randomuser.me/api/portraits/men/51.jpg" },
  { name: "Ananya Kapoor", img: "https://randomuser.me/api/portraits/women/68.jpg" },
];

const Main = ({ md }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth / 1.5;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`flex flex-col items-center px-4 md:px-20 overflow-x-hidden ${md ? "hidden" : "block"}`}>
      {/* Stories container */}
      <div className="relative flex justify-center w-full">
        <div className="w-[80%] flex items-center">
          <div
            ref={scrollRef}
            className={`slider-container ${md ? "hidden" : "flex"} md:gap-8 sm:gap-2 px-2 justify-start`}
          >
            {people.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 min-w-[80px] flex flex-col items-center"
              >
                <div className="w-19 h-19 sm:w-20 sm:h-20 rounded-full p-1 border-2 border-pink-500">
                  <img
                    src={item.img}
                    className="w-full h-full object-cover rounded-full"
                    alt={item.name}
                  />
                </div>
                <p className="text-xs sm:text-sm truncate text-center mt-1">
                  {item.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Post section */}
      <div className="w-[80%] flex justify-center">
        <Post />
      </div>
    </div>
  );
};

export default Main;
