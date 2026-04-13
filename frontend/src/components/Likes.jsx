import React from "react";
import Tweet from './Tweet';
import { useAppContext } from "../context/AppContext";

function Likes() {
  const { posts } = useAppContext();
  
  // Filter posts that are liked
  const likedPosts = posts.filter(post => post.isLiked);

  return (
    <div className="flex flex-col gap-1 p-2">
      {likedPosts.length > 0 ? (
        likedPosts.map(post => <Tweet key={post.id} post={post} />)
      ) : (
        <p className="p-4 text-center text-gray-500 mt-10">No posts liked yet.</p>
      )}
    </div>
  );
}

export default Likes;
