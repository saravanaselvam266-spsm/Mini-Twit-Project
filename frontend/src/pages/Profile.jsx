import React, { useState } from "react";
import { Outlet, NavLink, useLocation, Navigate, Link } from "react-router-dom";
import { Edit  } from "lucide-react";
import ProfileImg from "../assets/myimage.jpeg";
import EditModel from "./EditModel";
import { useAppContext } from "../context/AppContext";

function Profile() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { currentUser, posts } = useAppContext();

  return (
    <div className="max-w-2xl mx-auto border border-gray-100 min-h-screen bg-white">
      <div className="h-48 bg-gray-300"></div>
      {/* profile  */}
      <div className="px-4 pb-0 relative">
        <div className="flex justify-between items-start">
          <div>
            <img
              src={currentUser?.avatar && !currentUser.avatar.startsWith("blob:") ? currentUser.avatar : `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser?.name || "User")}&background=random&color=fff&bold=true`}
              alt="Profile"
              className="w-32 h-32 rounded-full border-4 border-white object-cover absolute -top-16 bg-white"
            />
          </div>

          <div className="mt-4">
            <button
              onClick={() => setOpen(true)}
              className="border border-gray-300 px-4 py-1.5 rounded-full font-bold hover:bg-gray-100 flex items-center gap-2 transition-colors"
            >
              <Edit size={18} /> Edit Profile
            </button>
            {open && <EditModel setOpen={setOpen} />}
          </div>
        </div>
        <div className="mt-16">
          <h2 className="text-xl font-bold">{currentUser?.name || ""}</h2>
          <p className="text-gray-500">@{currentUser?.handle || ""}</p>
        </div>

        <p className="mt-3 text-[15px] text-gray-900">
          {currentUser?.bio || "No bio yet."}
        </p>
        <div className="flex gap-4 mt-3 text-sm text-gray-500">
          <Link to="/follow/followers" className="hover:underline cursor-pointer">
            <strong className="text-black">{currentUser?.followers || 0}</strong> Followers
          </Link>
          <Link to="/follow/following" className="hover:underline cursor-pointer">
            <strong className="text-black">{currentUser?.following || 0}</strong> Following
          </Link>
        </div>
        
        {/* Navigation Tabs */}
        <div className="mt-4 flex border-b border-gray-200">
          <NavLink 
            to="/profile/posts"
            className={({ isActive }) => 
              `flex-1 text-center py-3.5 font-medium transition-colors hover:bg-gray-100 ${
                isActive || location.pathname === '/profile' 
                  ? 'text-black border-b-4 border-[#7c07c0]' 
                  : 'text-gray-500'
              }`
            }
          >
            Posts
          </NavLink>
          <NavLink 
            to="/profile/likes"
            className={({ isActive }) => 
              `flex-1 text-center py-3.5 font-medium transition-colors hover:bg-gray-100 ${
                isActive 
                  ? 'text-black border-b-4 border-[#7c07c0]' 
                  : 'text-gray-500'
              }`
            }
          >
            Likes
          </NavLink>
        </div>
      </div>
      <div>
        {location.pathname === '/profile' && <Navigate to="/profile/posts" replace />}
        <Outlet />
      </div>
    </div>
  );
}

export default Profile;
