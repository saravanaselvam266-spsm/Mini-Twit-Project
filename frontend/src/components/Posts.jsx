import React from 'react';
import Tweet from './Tweet';
import { useAppContext } from '../context/AppContext';

function Posts() {
  const { posts, currentUser } = useAppContext();
  
  // Filter posts by current user (since they want only posts posted by themself)
  const userPosts = posts.filter(post => post.userId === currentUser.id);

  return (
    <div className="flex flex-col gap-1 p-2">
      {userPosts.length > 0 ? (
        userPosts.map(post => <Tweet key={post.id} post={post} />)
      ) : (
        <p className="p-4 text-center text-gray-500 mt-10">No posts yet. Post something from the Home feed!</p>
      )}
    </div>
  );
}

export default Posts;