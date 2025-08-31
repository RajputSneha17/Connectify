import {
  X,
  AlignJustify,
  UserRound,
  Search,
  Users,
  MessageCircle,
  House,
  CirclePlus,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ md, SetMd }) => {
  return (
    <div className="fixed w-64">
      {/* Toggle Button */}
      <div
        onClick={() => SetMd(!md)}
        className={`fixed cursor-pointer block lg:hidden m-5 w-10 bg-[tomato] text-white px-2 py-1 rounded ${
          md ? "hidden" : "block"
        }`}
      >
        <AlignJustify />
      </div>

      {/* Sidebar */}
      <div
        className={`p-4 relative bg-white shadow h-screen sm:w-full ${
          md ? "block" : "hidden"
        } lg:block`}
      >
        {/* Close Button */}
        <div className="flex items-center justify-between h-8">
          <span
            onClick={() => SetMd(!md)}
            className="cursor-pointer block lg:hidden bg-[tomato] text-white px-2 py-1 rounded absolute right-3 top-3"
          >
            <X />
          </span>
        </div>

        {/* Sidebar Links */}
        <div className="flex pt-5 flex-col mt-4 w-1/1">
          <NavLink
            onClick={() => SetMd(false)}
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md no-underline transition mb-2
               ${
                 isActive
                   ? "bg-[#fff5f0] border border-[tomato] text-[tomato]"
                   : "text-[#333] hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
               }`
            }
          >
            <House />
            <span>Feed</span>
          </NavLink>

          <NavLink
            onClick={() => SetMd(false)}
            to="/messages"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md no-underline transition mb-2
               ${
                 isActive
                   ? "bg-[#fff5f0] border border-[tomato] text-[tomato]"
                   : "text-[#333] hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
               }`
            }
          >
            <MessageCircle />
            <span>Message</span>
          </NavLink>

          <NavLink
            onClick={() => SetMd(false)}
            to="/connections"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md no-underline transition mb-2
               ${
                 isActive
                   ? "bg-[#fff5f0] border border-[tomato] text-[tomato]"
                   : "text-[#333] hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
               }`
            }
          >
            <Users />
            <span>Connections</span>
          </NavLink>

          <NavLink
            onClick={() => SetMd(false)}
            to="/discover"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md no-underline transition mb-2
               ${
                 isActive
                   ? "bg-[#fff5f0] border border-[tomato] text-[tomato]"
                   : "text-[#333] hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
               }`
            }
          >
            <Search />
            <span>Discover</span>
          </NavLink>

          <NavLink
            onClick={() => SetMd(false)}
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-2 p-2 rounded-md no-underline transition mb-2
               ${
                 isActive
                   ? "bg-[#fff5f0] border border-[tomato] text-[tomato]"
                   : "text-[#333] hover:bg-[#fff5f0] hover:border hover:border-[tomato]"
               }`
            }
          >
            <UserRound />
            <span>Profile</span>
          </NavLink>
        </div>

        {/* Create Post Button */}
        <NavLink onClick={() => SetMd(false)} to="/create-post">
          <button className="mt-4 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#ffcc70] to-[#ff8c42] border-none text-white font-medium transition hover:brightness-110 rounded cursor-pointer">
            <CirclePlus />
            <span>Create Post</span>
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
