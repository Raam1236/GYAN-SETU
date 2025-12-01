
import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Post, PostType } from '../types';
import { fetchPosts as apiFetchPosts, MOCK_POSTS } from '../services/mockApi';
import { useAuth } from './AuthContext';

interface PostContextType {
  posts: Post[];
  loading: boolean;
  createPost: (postData: Omit<Post, 'id'|'authorId'|'likes'|'comments'|'timestamp'>) => Promise<void>;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const getPosts = async () => {
      setLoading(true);
      const fetchedPosts = await apiFetchPosts();
      setPosts(fetchedPosts);
      setLoading(false);
    };
    getPosts();
  }, []);

  const createPost = async (postData: Omit<Post, 'id'|'authorId'|'likes'|'comments'|'timestamp'>) => {
    if (!user) throw new Error("User not authenticated");
    
    return new Promise<void>(resolve => {
        setTimeout(() => {
            const newPost: Post = {
                ...postData,
                id: `post_${Date.now()}`,
                authorId: user.id,
                likes: [],
                comments: [],
                timestamp: new Date().toISOString()
            };
            MOCK_POSTS.unshift(newPost); // Add to the beginning of the mock DB
            setPosts(prevPosts => [newPost, ...prevPosts]);
            resolve();
        }, 500);
    });
  };

  return (
    <PostContext.Provider value={{ posts, loading, createPost }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};
