import React from "react";
import { Heart, MessageCircle, Repeat, Share, Trash2, Edit, Check, X } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { useState } from "react";

const Tweet = ({ post }) => {
  const { toggleLike, deletePost, editPost, currentUser } = useAppContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(post.content);

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePost(post.id);
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleSave = (e) => {
    e.stopPropagation();
    editPost(post.id, editedContent);
    setIsEditing(false);
  };

  const handleCancel = (e) => {
    e.stopPropagation();
    setEditedContent(post.content);
    setIsEditing(false);
  };

  return (
    <div className="border border-gray-200 rounded-2xl p-5 mb-4 shadow-sm bg-white hover:bg-gray-50 transition-colors cursor-pointer group/tweet">
      <div className="flex gap-4">
        {/* Avatar */}
        <img
          src={post.userAvatar}
          alt={post.userName}
          className="w-12 h-12 rounded-full border border-gray-200"
        />
        
        {/* Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900">{post.userName}</h3>
              <span className="text-gray-500 text-sm">@{post.userHandle}</span>
              <span className="text-gray-400 text-sm">· {post.timestamp}</span>
            </div>
            
            {post.userId === currentUser.id && !isEditing && (
              <div className="flex gap-1 opacity-0 group-hover/tweet:opacity-100 transition-opacity">
                <button 
                  onClick={handleEdit}
                  className="p-2 hover:bg-blue-100 hover:text-blue-600 rounded-full transition-colors"
                  title="Edit Post"
                >
                  <Edit size={16} />
                </button>
                <button 
                  onClick={handleDelete}
                  className="p-2 hover:bg-red-100 hover:text-red-600 rounded-full transition-colors"
                  title="Delete Post"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Text Content */}
          {isEditing ? (
            <div className="mb-4" onClick={(e) => e.stopPropagation()}>
              <textarea
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#9845c8] resize-none"
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                rows={3}
                autoFocus
              />
              <div className="flex gap-2 mt-2 justify-end">
                <button 
                  onClick={handleCancel}
                  className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="px-3 py-1 text-sm bg-[#9845c8] text-white rounded-full hover:bg-[#7c07c0]"
                >
                  Save
                </button>
              </div>
            </div>
          ) : (
            <p className="text-gray-800 mb-4 whitespace-pre-wrap leading-relaxed">
              {post.content}
            </p>
          )}

          {/* Post Image */}
          {post.image && (
            <div className="mb-4 mt-2">
              <img 
                src={post.image} 
                alt="Post ATTACHMENT" 
                className="w-full max-h-96 object-cover rounded-2xl border border-gray-100"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-between text-gray-500 max-w-md">
            <button className="flex items-center gap-2 hover:text-[#9845c8] transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-[#9845c8]/10">
                <MessageCircle size={18} />
              </div>
              <span className="text-sm">0</span>
            </button>
            <button className="flex items-center gap-2 hover:text-green-500 transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-green-100">
                <Repeat size={18} />
              </div>
              <span className="text-sm">0</span>
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(post.id);
              }}
              className={`flex items-center gap-2 transition-colors group ${post.isLiked ? 'text-[#7c07c0]' : 'hover:text-[#7c07c0]'}`}
            >
              <div className="p-2 rounded-full group-hover:bg-[#7c07c0]/10">
                <Heart size={18} fill={post.isLiked ? "currentColor" : "none"} />
              </div>
              <span className="text-sm">{post.likes}</span>
            </button>
            <button className="flex items-center gap-2 hover:text-[#9845c8] transition-colors group">
              <div className="p-2 rounded-full group-hover:bg-[#9845c8]/10">
                <Share size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tweet;
