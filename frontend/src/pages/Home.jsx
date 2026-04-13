import React from "react";
import CreatePost from "../components/CreatePost";
import Tweet from "../components/Tweet";
import { useAppContext } from "../context/AppContext";

function Home() {
  const { posts } = useAppContext();

  return (
    <div className="max-w-2xl mx-auto w-full">
      <h1 className="text-2xl font-bold mb-6 px-2 text-gray-900">Home</h1>
      
      {/* Create Post Form */}
      <CreatePost />

      {/* Posts Feed */}
      <div className="flex flex-col gap-1">
        {posts.map((post) => (
          <Tweet key={post.id} post={post} />
        ))}
        {posts.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No posts yet. Be the first to share!</p>
        )}
      </div>
    </div>
  );
}

export default Home;
