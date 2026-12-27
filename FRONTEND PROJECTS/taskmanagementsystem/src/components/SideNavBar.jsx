import {
  DiamondPlus,
  EllipsisVertical,
  LayoutGrid,
  UserPen,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const SideNavBar = ({ className }) => {
  const [showSideBar, setShowSideBar] = useState(false);
  const handleShowSideBar = (e) => {
    console.log("hello");
    setShowSideBar((prev) => !prev);
  };

  return (
    <aside
      className={`${className} ${!showSideBar ? "w-40" : "w-15"} transition-[width] duration-1000 ease-in-out flex flex-col justify-center items-center gap-5`}
    >
      <div className="h-25 shrink-0 flex justify-center items-center">
        <div className="flex justify-center items-center cursor-pointer ">
          <EllipsisVertical onClick={handleShowSideBar} />
          <p
            className={`overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out ${
              showSideBar ? "max-w-0 opacity-0" : "max-w-20 opacity-100"
            }`}
          >
            Menu
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col gap-5 justify-center items-start">
          <Link
          to="/dashboard"
          className="flex justify-center items-start gap-5 pl-2">
            <LayoutGrid />
            <p
              className={`overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out 
                ${showSideBar ? "max-w-0 opacity-0 " : "max-w-25 opacity-100"}`}
            >
              Dashboard
            </p>
          </Link>
          <Link 
          to="/dashboard/users"
          className="flex justify-center items-center gap-5 pl-2">
            <UserPen />
            <p
              className={`overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out 
                ${showSideBar ? "max-w-0 opacity-0 " : "max-w-20 opacity-100"}`}
            >
              user
            </p>
          </Link>
            <Link
             to="/dashboard/tasks"
             className="flex justify-center items-center gap-5 pl-2">
            <DiamondPlus className="text-white" />
              <p
                className={`overflow-hidden whitespace-nowrap transition-all duration-500 ease-in-out 
                ${showSideBar ? "max-w-0 opacity-0 " : "max-w-20 opacity-100"}`}
              >
                task
              </p>
            </Link>
         
        </div>
      </div>
    </aside>
  );
};

export default SideNavBar;
