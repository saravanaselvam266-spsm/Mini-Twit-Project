import React from "react";
import { X } from "lucide-react";
import CreatePost from "./CreatePost";
import { useAppContext } from "../context/AppContext";

const PostModal = () => {
  const { isPostModalOpen, setIsPostModalOpen } = useAppContext();

  if (!isPostModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/50 backdrop-blur-sm p-4">
      <div 
        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <button 
            onClick={() => setIsPostModalOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
          >
            <X size={20} />
          </button>
          <div className="flex-1 px-4">
            <h2 className="text-xl font-bold text-gray-900">Create Post</h2>
          </div>
          <div className="w-10"></div> {/* Spacer for symmetry */}
        </div>
        
        <div className="p-4 overflow-y-auto max-h-[70vh]">
          <CreatePost isModal={true} />
        </div>
      </div>
      
      {/* Click backdrop to close */}
      <div 
        className="absolute inset-0 -z-10" 
        onClick={() => setIsPostModalOpen(false)}
      ></div>
    </div>
  );
};

export default PostModal;
