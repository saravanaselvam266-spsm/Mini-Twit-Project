import React from 'react';
import UserCard from './UserCard';
import { useAppContext } from '../context/AppContext';

function Followers() {
  const { users, currentUser } = useAppContext();
  
  // Filter for users who follow the current user
  const followersList = users.filter(user => currentUser?.followers?.includes(user.id));

  return (
    <div className="flex flex-col p-1">
      {followersList.length > 0 ? (
        followersList.map(user => <UserCard key={user.id} user={user} />)
      ) : (
        <p className="p-4 text-center text-gray-500 mt-10">You don't have any followers yet.</p>
      )}
    </div>
  );
}

export default Followers;
