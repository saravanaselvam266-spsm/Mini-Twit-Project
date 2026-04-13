import React from "react";
import { Outlet, NavLink, useLocation, Navigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useAppContext } from "../context/AppContext";

function Follow() {
  const location = useLocation();
  const { currentUser } = useAppContext();

  return (
    <div className="max-w-2xl mx-auto border border-gray-100 min-h-screen bg-white">
      {/* Header */}
      <div className="px-4 py-3 border-b flex items-center sticky top-0 bg-white/80 backdrop-blur-md z-10">
        <Link to="/profile" className="p-2 mr-4 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-xl font-bold">{currentUser?.name || "Saravana Perumal"}</h1>
          <p className="text-xs text-gray-500">{currentUser?.handle || "@saravana"}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200">
        <NavLink 
          to="/follow/followers"
          className={({ isActive }) => 
            `flex-1 text-center py-3.5 font-medium transition-colors hover:bg-gray-100 ${
              isActive || location.pathname === '/follow' 
                ? 'text-black border-b-4 border-[#7c07c0]' 
                : 'text-gray-500'
            }`
          }
        >
          Followers
        </NavLink>
        <NavLink 
          to="/follow/following"
          className={({ isActive }) => 
            `flex-1 text-center py-3.5 font-medium transition-colors hover:bg-gray-100 ${
              isActive 
                ? 'text-black border-b-4 border-[#7c07c0]' 
                : 'text-gray-500'
            }`
          }
        >
          Following
        </NavLink>
      </div>

      {/* Content */}
      <div>
        {location.pathname === '/follow' && <Navigate to="/follow/followers" replace />}
        <Outlet />
      </div>
    </div>
  );
}

export default Follow;