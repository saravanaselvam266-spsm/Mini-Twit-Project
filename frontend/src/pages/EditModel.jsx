import React, { useState } from "react";
import { X, Camera } from "lucide-react";
import ProfileImg from "../assets/myimage.jpeg";
import { useAppContext } from "../context/AppContext";

function EditModel({ setOpen }) {
  const { currentUser, updateProfile } = useAppContext();
  const [name, setName] = useState(currentUser?.name || "");
  const [bio, setBio] = useState(currentUser?.bio || "");
  const [avatarPreview, setAvatarPreview] = useState(currentUser?.avatar || ProfileImg);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // IMPORTANT: We use FileReader (Base64) because temporary blob URLs (URL.createObjectURL) 
      // expire as soon as you refresh the page. Base64 strings stay in the database forever!
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await updateProfile({ name, bio, avatar: avatarPreview });
    if (result.success) {
      setOpen(false);
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4 sm:p-0">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-3 px-4 backdrop-blur-md bg-white/80 z-10 sticky top-0 relative">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setOpen(false)} 
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl font-bold">Edit profile</h2>
          </div>
          <button 
            onClick={handleSubmit} 
            className="bg-black text-white px-5 py-1.5 rounded-full font-bold hover:bg-gray-800 transition-colors text-sm"
          >
            Save
          </button>
        </div>

        <div className="overflow-y-auto pb-6 relative">
          {/* Cover & Avatar Images */}
          <div className="relative">
            <div className="h-48 bg-gray-300 relative flex justify-center items-center group cursor-pointer m-1">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors"></div>
              <div className="bg-black/40 p-2.5 rounded-full text-white backdrop-blur-sm z-10 hover:bg-black/50 transition-colors">
                <Camera size={22} />
              </div>
            </div>
            <div className="absolute -bottom-16 left-4 z-20">
              <div className="relative group cursor-pointer">
                <img
                  src={avatarPreview}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-white object-cover group-hover:brightness-90 transition-all"
                />
                <label className="absolute inset-0 flex justify-center items-center cursor-pointer">
                   <div className="bg-black/40 p-2.5 rounded-full text-white backdrop-blur-sm hover:bg-black/50 transition-colors">
                      <Camera size={22} />
                   </div>
                   <input 
                     type="file" 
                     className="hidden" 
                     accept="image/*"
                     onChange={handleAvatarChange}
                   />
                </label>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <form className="mt-20 px-4 flex flex-col gap-6" onSubmit={handleSubmit}>
            <div className="relative">
              <input
                type="text"
                id="name"
                className="w-full border border-gray-300 rounded-md px-3 pt-6 pb-2 text-gray-900 focus:outline-none focus:border-[#7c07c0] focus:ring-1 focus:ring-[#7c07c0] transition-colors peer"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label 
                htmlFor="name" 
                className="absolute left-3 top-2 text-xs text-gray-500 peer-focus:text-[#7c07c0] transition-colors"
              >
                Name
              </label>
            </div>

            <div className="relative">
              <textarea
                id="bio"
                rows="3"
                className="w-full border border-gray-300 rounded-md px-3 pt-6 pb-2 text-gray-900 focus:outline-none focus:border-[#7c07c0] focus:ring-1 focus:ring-[#7c07c0] transition-colors resize-none peer"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              ></textarea>
              <label 
                htmlFor="bio" 
                className="absolute left-3 top-2 text-xs text-gray-500 peer-focus:text-[#7c07c0] transition-colors"
              >
                Bio
              </label>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

export default EditModel;
