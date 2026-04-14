import React, { createContext, useState, useContext, useEffect } from "react";
import api from "../utils/api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    if (!savedUser) return null;
    const user = JSON.parse(savedUser);
    return { ...user, id: user.id || user._id };
  });

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [followingIds, setFollowingIds] = useState([]);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!currentUser;

  // --- Helpers ---
  const getAvatarUrl = (user) => {
    if (user?.avatar && user.avatar !== "") return user.avatar;
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "User")}&background=random&color=fff`;
  };

  const transformPost = (post) => {
    if (!post) return null; // 🔥 safety

    return {
      id: post._id,
      userId: post.user?._id || post.user || null,
      userName: post.user?.name || "Deleted User",
      userHandle: post.user?.handle || "unknown",
      userAvatar: getAvatarUrl(post.user),
      content: post.content,
      image: post.image,
      timestamp: post.createdAt
        ? new Date(post.createdAt).toLocaleDateString()
        : "Just now",
      likes: post.likes?.length || 0,
      isLiked: post.likes?.includes(currentUser?.id || currentUser?._id),
    };
  };

  const transformUser = (user) => {
    if (!user) return null; // 🔥 safety

    const userId = user._id || user.id;

    return {
      id: userId,
      name: user.name,
      handle: user.handle,
      avatar: getAvatarUrl(user),
      bio: user.bio || "",
      followers: user.followers || 0,
      following: user.following || 0,
      isFollowing: followingIds.includes(userId),
    };
  };

  // --- Fetch Data ---
  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);

        const [postsRes, usersRes, followsRes] = await Promise.all([
          api.get("/posts"),
          api.get("/users"),
          api.get(`/users/${currentUser.id}/following`),
        ]);

        // 🔥 FIX 1: Remove null users
        const fIds = (followsRes.data || [])
          .filter((u) => u && u._id)
          .map((u) => u._id);

        setFollowingIds(fIds);

        // 🔥 FIX 2: Safe posts
        const safePosts = (postsRes.data || [])
          .filter((p) => p !== null)
          .map(transformPost)
          .filter(Boolean);

        setPosts(safePosts);

        // 🔥 FIX 3: Safe users
        const safeUsers = (usersRes.data || [])
          .filter((u) => u !== null)
          .map((u) => {
            const userId = u._id || u.id;

            return {
              id: userId,
              name: u.name,
              handle: u.handle,
              avatar: getAvatarUrl(u),
              bio: u.bio || "",
              followers: u.followers || 0,
              following: u.following || 0,
              isFollowing: fIds.includes(userId),
            };
          });

        setUsers(safeUsers);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, currentUser?.id]);

  // --- Auth ---
  const login = async (email, password) => {
    try {
      const response = await api.post("/users/login", { email, password });
      const userData = { ...response.data, id: response.data._id };
      setCurrentUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await api.post("/users/signup", userData);
      const newUser = { ...response.data, id: response.data._id };
      setCurrentUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Signup failed",
      };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("user");
  };

  // --- Posts ---
  const addPost = async (content, image = null) => {
    try {
      const response = await api.post("/posts", {
        userId: currentUser.id,
        content,
        image,
      });

      const newPost = transformPost(response.data);
      if (newPost) {
        setPosts([newPost, ...posts]);
      }
    } catch (error) {
      console.error("Error adding post:", error);
    }
  };

  const toggleLike = async (postId) => {
    try {
      const response = await api.post(`/posts/${postId}/like`, {
        currentUserId: currentUser.id,
      });

      const updatedPost = response.data;

      setPosts(
        posts.map((post) =>
          post.id === postId
            ? {
                ...post,
                likes: updatedPost.likes?.length || 0,
                isLiked: updatedPost.likes?.includes(currentUser.id),
              }
            : post,
        ),
      );
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  const deletePost = async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);
      setPosts(posts.filter((post) => post.id !== postId));
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const editPost = async (postId, newContent) => {
    try {
      const response = await api.put(`/posts/${postId}`, {
        content: newContent,
      });

      const updatedPost = transformPost(response.data);

      setPosts(posts.map((post) => (post.id === postId ? updatedPost : post)));
    } catch (error) {
      console.error("Error editing post:", error);
    }
  };

  // --- Follow ---
  const toggleFollow = async (userId) => {
    try {
      await api.post(`/users/${userId}/follow`, {
        currentUserId: currentUser.id,
      });

      const [usersRes, followingRes] = await Promise.all([
        api.get("/users"),
        api.get(`/users/${currentUser.id}/following`),
      ]);

      const newFollowingIds = (followingRes.data || [])
        .filter((u) => u && u._id)
        .map((u) => u._id);

      setFollowingIds(newFollowingIds);

      const mappedUsers = (usersRes.data || [])
        .filter((u) => u !== null)
        .map(transformUser)
        .filter(Boolean);

      setUsers(mappedUsers);
    } catch (error) {
      console.error("Error toggling follow:", error);
    }
  };

  // --- Profile ---
  const updateProfile = async (updateData) => {
    try {
      const response = await api.put(`/users/${currentUser.id}`, updateData);

      const updatedUser = { ...response.data, id: response.data._id };
      setCurrentUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      const usersRes = await api.get("/users");

      setUsers(
        (usersRes.data || [])
          .filter((u) => u !== null)
          .map(transformUser)
          .filter(Boolean),
      );

      return { success: true };
    } catch (error) {
      console.error("Error updating profile:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Update failed",
      };
    }
  };

  const value = {
    currentUser,
    posts,
    users,
    loading,
    isAuthenticated,
    isPostModalOpen,
    setIsPostModalOpen,
    login,
    signup,
    logout,
    addPost,
    deletePost,
    editPost,
    toggleLike,
    toggleFollow,
    updateProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
