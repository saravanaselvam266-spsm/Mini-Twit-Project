import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../utils/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) return null;
    const user = JSON.parse(savedUser);
    // Ensure id is always there (fallback for older logins)
    return { ...user, id: user.id || user._id };
  });

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!currentUser;

  // --- Data Transformation Helpers ---
  
  // Helper to transform a single post from backend format to frontend format
  const transformPost = (post) => ({
    id: post._id,
    userId: post.user?._id || post.user, // Handle populated or unpopulated user
    userName: post.user?.name || currentUser?.name || "Unknown",
    userHandle: post.user?.handle || currentUser?.handle || "@unknown",
    userAvatar: post.user?.avatar || currentUser?.avatar || "https://ui-avatars.com/api/?name=User",
    content: post.content,
    image: post.image,
    timestamp: post.createdAt ? new Date(post.createdAt).toLocaleDateString() : "Just now",
    likes: post.likes?.length || 0,
    isLiked: post.likes?.includes(currentUser?.id || currentUser?._id),
  });

  // Helper to transform a single user from backend format to frontend format
  const transformUser = (user) => ({
    id: user._id,
    name: user.name,
    handle: user.handle,
    avatar: user.avatar,
    bio: user.bio,
    followers: user.followers || [],
    following: user.following || [],
    isFollowing: user.followers?.includes(currentUser?.id || currentUser?._id) || false
  });

  // Fetch initial data
  useEffect(() => {
    // Only fetch if authenticated
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const [postsRes, usersRes] = await Promise.all([
          api.get('/posts'),
          api.get('/users')
        ]);
        
        setPosts(postsRes.data.map(transformPost));
        setUsers(usersRes.data.map(transformUser));
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [isAuthenticated, currentUser?.id]); 

  // Login function
  const login = async (email, password) => {
    try {
      const response = await api.post('/users/login', { email, password });
      const userData = { ...response.data, id: response.data._id };
      setCurrentUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || "Login failed" };
    }
  };

  // Signup function
  const signup = async (userData) => {
    try {
      const response = await api.post('/users/signup', userData);
      const newUser = { ...response.data, id: response.data._id };
      setCurrentUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || "Signup failed" };
    }
  };

  // Logout function
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('user');
  };

  // Function to add a new post
  const addPost = async (content, image = null) => {
    try {
      const response = await api.post('/posts', { 
        userId: currentUser.id, 
        content, 
        image 
      });
      setPosts([transformPost(response.data), ...posts]);
    } catch (error) {
      console.error("Error adding post:", error);
    }
  };

  // Function to toggle like on a post
  const toggleLike = async (postId) => {
    try {
      const response = await api.post(`/posts/${postId}/like`, { 
        currentUserId: currentUser.id 
      });
      const updatedPost = response.data;
      // Update local state by finding and replacing
      setPosts(posts.map(post => 
        post.id === postId ? { 
          ...post, 
          likes: updatedPost.likes.length,
          isLiked: updatedPost.likes.includes(currentUser.id)
        } : post
      ));
    } catch (error) {
      console.error("Error toggling like:", error);
    }
  };

  // Function to toggle follow on a user
  const toggleFollow = async (userId) => {
    try {
      await api.post(`/users/${userId}/follow`, { 
        currentUserId: currentUser.id 
      });
      // Fetch users again to update follow status 
      const usersRes = await api.get('/users');
      const mappedUsers = usersRes.data.map(transformUser);
      setUsers(mappedUsers);

      // Update currentUser counts by finding updated self in the list
      const updatedSelf = mappedUsers.find(u => u.id === currentUser.id);
      if (updatedSelf) {
        const newUserData = { ...currentUser, ...updatedSelf };
        setCurrentUser(newUserData);
        localStorage.setItem('user', JSON.stringify(newUserData));
      }
    } catch (error) {
      console.error("Error toggling follow:", error);
    }
  };

  const updateProfile = async (updateData) => {
    try {
      const response = await api.put(`/users/${currentUser.id}`, updateData);
      const updatedUser = { ...response.data, id: response.data._id };
      setCurrentUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Also refresh the users list so others see the changes
      const usersRes = await api.get('/users');
      setUsers(usersRes.data.map(transformUser));
      
      return { success: true };
    } catch (error) {
      console.error("Error updating profile:", error);
      return { success: false, message: error.response?.data?.message || "Update failed" };
    }
  };

  const deletePost = async (postId) => {
    try {
      await api.delete(`/posts/${postId}`);
      setPosts(posts.filter(post => post.id !== postId));
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const editPost = async (postId, newContent) => {
    try {
      const response = await api.put(`/posts/${postId}`, { content: newContent });
      const updatedPost = transformPost(response.data);
      setPosts(posts.map(post => 
        post.id === postId ? updatedPost : post
      ));
    } catch (error) {
      console.error("Error editing post:", error);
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
