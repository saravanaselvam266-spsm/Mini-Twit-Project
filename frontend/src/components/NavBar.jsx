import React, { useState } from "react";
import Logo from "../assets/twitter_image.png";
import { Link } from "react-router-dom";
import dp from "../assets/myimage.jpeg";
import { Search } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function NavBar() {
  const { currentUser } = useAppContext();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // Future: redirect to search results page
  };

  return (
    <>
      <div className="flex items-center justify-between px-[20px] border-b h-[80px] bg-white sticky top-0 z-50">
        <Link to="/">
          <div className="flex items-center">
            <img src={Logo} alt="Mini-Twit Logo" className="w-10 h-10" />
            <h1 className="text-[26px] font-bold text-[#7c07c0] ml-2 hidden sm:block">
              Mini Twit
            </h1>
          </div>
        </Link>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-lg mx-6">
          <form 
            onSubmit={handleSearch}
            className="flex items-center bg-gray-100 rounded-full px-4 py-2 border border-transparent focus-within:border-[#7c07c0] focus-within:bg-white transition-colors group"
          >
            <Search size={20} className="text-gray-500 group-focus-within:text-[#7c07c0]" />
            <input 
              type="text" 
              placeholder="Search Mini Twit" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none w-full ml-3 text-gray-900 placeholder-gray-500"
            />
          </form>
        </div>

        <Link to="/profile">
          <div className="flex items-center gap-[10px] hover:bg-gray-50 p-2 rounded-full transition-colors pr-4">
            <div className="relative">
              <img 
                src={currentUser?.avatar && !currentUser.avatar.startsWith("blob:") ? currentUser.avatar : `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser?.name || "User")}&background=random&color=fff&bold=true`} 
                alt="Profile" 
                className="w-11 h-11 rounded-full object-cover border border-gray-200" 
              />
              <div className="h-[12px] w-[12px] bg-green-500 rounded-full absolute right-0 bottom-0 border-white border-2"></div>
            </div>
            <div className="leading-[18px] hidden md:block">
              <h1 className="font-bold text-sm text-gray-900">{currentUser?.name || "Saravana.S"}</h1>
              <h1 className="text-xs text-gray-500">@{currentUser?.handle || "saravana@gmail.com"}</h1>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
}

export default NavBar;
