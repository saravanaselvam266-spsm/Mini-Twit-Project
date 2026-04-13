import React, { useState } from "react";
import { Search } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import UserCard from "../components/UserCard";

function Explore() {
  const { users } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.handle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-2xl mx-auto w-full">
      <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 pb-4">
        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-[#7c07c0]">
            <Search size={20} />
          </div>
          <input
            type="text"
            className="w-full bg-gray-100 text-gray-900 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-1 focus:ring-[#7c07c0] focus:bg-white transition-colors"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-4 border border-gray-200 rounded-2xl bg-white overflow-hidden shadow-sm">
        <h2 className="font-bold text-xl p-4 border-b border-gray-100 text-gray-900">
          Who to follow
        </h2>
        
        <div className="flex flex-col">
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <UserCard key={user.id} user={user} />
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              No users found matching "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Explore;