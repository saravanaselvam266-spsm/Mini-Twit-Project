import React, { useState, useEffect } from 'react';
import UserCard from './UserCard';
import { useAppContext } from '../context/AppContext';
import api from '../utils/api';

function Followers() {
  const { currentUser, followingIds } = useAppContext([]);
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchFollowers = async () => {
      try {
        const res = await api.get(`/users/${currentUser?.id}/followers`);
        setFollowers(res.data);
      } catch (error) {
        console.error("Error fetching followers:", error);
      } finally {
        setLoading(false);
      }
    };
    if (currentUser?.id) fetchFollowers();
  }, [currentUser?.id]);

  if (loading) return <div className="p-8 text-center text-gray-400">Loading...</div>;

  return (
    <div className="flex flex-col p-1">
      {followers.length > 0 ? (
        followers.map(user => {
          const userId = user._id || user.id;
          return (
            <UserCard 
              key={userId} 
              user={{
                ...user, 
                id: userId, 
                isFollowing: followingIds?.includes(userId)
              }} 
            />
          );
        })
      ) : (
        <p className="p-4 text-center text-gray-500 mt-10">You don't have any followers yet.</p>
      )}
    </div>
  );
}

export default Followers;
