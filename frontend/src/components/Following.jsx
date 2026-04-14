import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";
import { useAppContext } from "../context/AppContext";
import api from "../utils/api";

function Following() {
  const { currentUser } = useAppContext();
  const [followingList, setFollowingList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFollowing = async () => {
      try {
        const res = await api.get(`/users/${currentUser?.id}/following`);
        setFollowingList(res.data || []);
      } catch (error) {
        console.error("Error fetching following:", error);
      } finally {
        setLoading(false);
      }
    };
    if (currentUser?.id) fetchFollowing();
  }, [currentUser?.id]);

  if (loading)
    return <div className="p-8 text-center text-gray-400">Loading...</div>;

  const validUsers = followingList.filter(Boolean);

  return (
    <div className="flex flex-col p-1">
      {validUsers.length > 0 ? (
        validUsers.map((user) => {
          <UserCard
            key={user._id || user.id}
            user={{ ...user, id: user._id || user.id, isFollowing: true }}
          />;
        })
      ) : (
        <p className="p-4 text-center text-gray-500 mt-10">
          You aren't following anyone yet.
        </p>
      )}
    </div>
  );
}

export default Following;
