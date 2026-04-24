import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const FoodContext = createContext(null);

const API_BASE_URL = 'http://localhost:5000/api';

export function FoodProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Fetch initial posts and notifications
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/posts`);
        setPosts(response.data);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
      }
    };
    fetchData();
  }, []);

  const addPost = useCallback(async (postData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/posts`, postData);
      const newPost = response.data;
      setPosts((prev) => [newPost, ...prev]);
      
      const newNotif = {
        id: Date.now(),
        message: `New food posted: ${newPost.foodName}`,
        time: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => [newNotif, ...prev]);
    } catch (err) {
      console.error('Failed to add post:', err);
    }
  }, []);

  const acceptPost = useCallback(async (postId, orgName = 'Helping Hands NGO') => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/posts/${postId}`, {
        status: 'accepted',
        acceptedBy: orgName
      });
      const updatedPost = response.data;
      setPosts((prev) => prev.map(p => p._id === postId ? updatedPost : p));
    } catch (err) {
      console.error('Failed to accept post:', err);
    }
  }, []);

  const completePost = useCallback(async (postId) => {
    try {
      const response = await axios.patch(`${API_BASE_URL}/posts/${postId}`, {
        status: 'completed'
      });
      const updatedPost = response.data;
      setPosts((prev) => prev.map(p => p._id === postId ? updatedPost : p));
    } catch (err) {
      console.error('Failed to complete post:', err);
    }
  }, []);

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <FoodContext.Provider
      value={{
        posts,
        notifications,
        unreadCount,
        addPost,
        acceptPost,
        completePost,
        markNotificationsRead,
      }}
    >
      {children}
    </FoodContext.Provider>
  );
}

export function useFoodContext() {
  const context = useContext(FoodContext);
  if (!context) {
    throw new Error('useFoodContext must be used within a FoodProvider');
  }
  return context;
}

export default FoodContext;
