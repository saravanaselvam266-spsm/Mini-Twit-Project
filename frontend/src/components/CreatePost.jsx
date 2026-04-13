import React, { useState, useRef } from "react";
import { useAppContext } from "../context/AppContext";
import { Image as ImageIcon, X } from "lucide-react";

const CreatePost = ({ isModal = false }) => {
  const { addPost, currentUser, setIsPostModalOpen } = useAppContext();
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim() && !image) return;
    addPost(content, image);
    setContent("");
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // Close modal if it's open
    if (setIsPostModalOpen) {
      setIsPostModalOpen(false);
    }
  };

  return (
    <div className={`${isModal ? '' : 'border border-gray-200 rounded-2xl shadow-sm mb-6'} p-4 bg-white`}>
      <div className="flex gap-4">
        <img
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-12 h-12 rounded-full border border-gray-200"
        />
        <form onSubmit={handleSubmit} className="flex-1">
          <textarea
            className="w-full bg-transparent border-b border-gray-200 focus:outline-none focus:border-[#7c07c0] resize-none pb-2 text-lg text-gray-900"
            placeholder="What's happening?"
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          
          {image && (
            <div className="relative mt-3 inline-block">
              <img src={image} alt="Preview" className="max-h-64 rounded-xl border border-gray-200 object-cover" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-2 right-2 bg-gray-900/60 hover:bg-gray-900 text-white p-1 rounded-full transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          )}

          <div className="flex justify-between items-center mt-3">
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-[#9845c8] hover:bg-[#9845c8]/10 p-2 rounded-full transition-colors flex items-center justify-center"
                title="Add Photo"
              >
                <ImageIcon size={20} />
              </button>
              <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
              />
            </div>
            <button
              type="submit"
              disabled={!content.trim() && !image}
              className="bg-[#9845c8] text-[#F9F4DA] px-6 py-2 rounded-full font-medium hover:bg-[#7c07c0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
