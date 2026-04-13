import React from "react";
import { useAppContext } from "../context/AppContext";

const UserCard = ({ user }) => {
  const { toggleFollow } = useAppContext();

  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <div className="flex items-center gap-3">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-12 h-12 rounded-full border border-gray-200"
        />
        <div className="flex flex-col">
          <span className="font-bold text-gray-900">{user.name}</span>
          <span className="text-gray-500 text-sm">{user.handle}</span>
        </div>
      </div>
      
      <button
        onClick={() => toggleFollow(user.id)}
        className={`px-4 py-1.5 rounded-full font-medium text-sm transition-colors ${
          user.isFollowing
            ? "bg-white text-gray-900 border border-gray-300 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
            : "bg-[#9845c8] text-[#F9F4DA] hover:bg-[#7c07c0]"
        }`}
      >
        {user.isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
};

export default UserCard;
