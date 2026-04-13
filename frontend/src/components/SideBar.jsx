import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, User, Bell, Search, LogOut, UserPlus } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function SideBar() {
  const { logout, setIsPostModalOpen } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <div className="flex w-55 flex-col justify-between border border-t-0 h-[100%]">
      <div className="flex flex-col justify-center p-5 ">
        <Link
          to="/"
          className="flex p-2 m-2 gap-3 hover:bg-[#9845c8] hover:text-[#F9F4DA] hover:rounded-2xl"
        >
          <Home />
          Home
        </Link>
        <Link
          to="/explore"
          className="flex p-2 m-2 gap-3 hover:bg-[#9845c8] hover:text-[#F9F4DA] hover:rounded-2xl"
        >
          <Search />
          Explore
        </Link>
        <Link
          to="/follow"
          className="flex p-2 m-2 gap-3 hover:bg-[#9845c8] hover:text-[#F9F4DA] hover:rounded-2xl"
        >
          <UserPlus />
          Follow
        </Link>
        <Link
          to="/profile"
          className="flex p-2 m-2 gap-3 hover:bg-[#9845c8] hover:text-[#F9F4DA] hover:rounded-2xl"
        >
          <User />
          Profile
        </Link>
        <button
          onClick={() => setIsPostModalOpen(true)}
          className="bg-[#9845c8] text-[#F9F4DA] rounded-2xl p-2 w-40 flex justify-center m-2 font-medium"
        >
          Post
        </button>
      </div>

      <button 
        onClick={handleLogout}
        className=" flex justify-center p-3 m-3 gap-2 text-red-500 hover:bg-gray-300 hover:rounded-2xl"
      >
        <LogOut />
        Logout
      </button>
    </div>
  );
}

export default SideBar;
