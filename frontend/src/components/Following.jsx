import React from 'react';
import UserCard from './UserCard';
import { useAppContext } from '../context/AppContext';

function Following() {
  const { users } = useAppContext();
  
  // Filter for users that the current user is following
  const followingUsers = users.filter(user => user.isFollowing);

  return (
    <div className="flex flex-col p-1">
      {followingUsers.length > 0 ? (
        followingUsers.map(user => <UserCard key={user.id} user={user} />)
      ) : (
        <p className="p-4 text-center text-gray-500 mt-10">You aren't following anyone yet.</p>
      )}
    </div>
  );
}

export default Following;
