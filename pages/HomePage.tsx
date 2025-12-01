import React from 'react';
import { usePosts } from '../contexts/PostContext';
import { Post } from '../types';
import { MOCK_USERS } from '../services/mockApi';

const HeartIcon = ({ className, isLiked }: { className?: string, isLiked?: boolean }) => (
  <svg aria-label="Like" className={className} fill={isLiked ? "#ef4444" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
  </svg>
);

const CommentIcon = ({ className }: { className?: string }) => (
  <svg aria-label="Comment" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.761 9.761 0 0 1-2.543-.381l-4.26 1.065a.375.375 0 0 1-.47-.47l1.065-4.26A9.761 9.761 0 0 1 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
  </svg>
);

const ShareIcon = ({ className }: { className?: string }) => (
  <svg aria-label="Share Post" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
  </svg>
);

const BookmarkIcon = ({ className }: { className?: string }) => (
    <svg aria-label="Save" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.5 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z" />
    </svg>
);


const PostCard: React.FC<{ post: Post }> = ({ post }) => {
  const author = MOCK_USERS.find(u => u.id === post.authorId);
  if (!author) return null;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6 animate-slide-up border border-gray-200">
      <div className="p-3 flex items-center">
        <img src={author.profilePicture} alt={author.firstName} className="h-9 w-9 rounded-full mr-3" />
        <div>
          <p className="font-bold text-sm text-text-primary">{author.username}</p>
          <p className="text-xs text-text-secondary">{new Date(post.timestamp).toLocaleDateString()}</p>
        </div>
      </div>

      {post.type === 'IMAGE' && <img src={post.content} alt="Post content" className="w-full h-auto" />}
      
      <div className="px-4 py-3">
        {post.title && <h3 className="text-lg font-bold mb-1 text-text-primary">{post.title}</h3>}
        <p className="text-text-secondary whitespace-pre-wrap text-sm">{post.type === 'BLOG' ? `${post.content.substring(0, 150)}...` : null}</p>
      </div>

      <div className="flex justify-between items-center px-3 py-2">
        <div className="flex space-x-4 text-text-primary">
           <button className="flex items-center space-x-2 hover:opacity-70 transition-opacity">
             <HeartIcon className="h-6 w-6" />
           </button>
           <button className="flex items-center space-x-2 hover:opacity-70 transition-opacity">
             <CommentIcon className="h-6 w-6" />
           </button>
           <button className="flex items-center space-x-2 hover:opacity-70 transition-opacity">
             <ShareIcon className="h-6 w-6" />
           </button>
        </div>
        <button className="hover:opacity-70 transition-opacity">
            <BookmarkIcon className="h-6 w-6" />
        </button>
      </div>
       <div className="px-4 pb-3">
         <p className="text-sm font-semibold">{post.likes.length} likes</p>
      </div>
    </div>
  );
};

const StoryCircle: React.FC<{ user: { profilePicture: string; username: string } }> = ({ user }) => (
    <div className="flex-shrink-0 text-center">
        <div className="w-16 h-16 p-1 border-2 border-brand-secondary rounded-full mx-auto">
            <img className="w-full h-full rounded-full object-cover" src={user.profilePicture} alt={user.username} />
        </div>
        <p className="text-xs mt-1 truncate w-16">{user.username}</p>
    </div>
);

const HomePage: React.FC = () => {
  const { posts, loading } = usePosts();
  const gurus = MOCK_USERS.filter(u => u.accountType === 'GURU');

  return (
    <div className="animate-fade-in">
      <header className="flex justify-between items-center p-3 border-b bg-white/95 backdrop-blur-sm fixed top-0 left-0 right-0 max-w-lg mx-auto z-10 h-14">
        <h1 className="text-2xl font-bold text-brand-primary" style={{ fontFamily: "'Grand Hotel', cursive" }}>Gyan Setu</h1>
        <div className="flex items-center space-x-4">
            <HeartIcon className="h-6 w-6" />
            <ShareIcon className="h-6 w-6" />
        </div>
      </header>
      
      <div className="container mx-auto max-w-lg px-4 pt-16">
        <div className="mb-4">
            <div className="flex space-x-4 overflow-x-auto pb-2 -mx-4 px-4">
                {gurus.map(guru => <StoryCircle key={guru.id} user={guru} />)}
            </div>
        </div>

        {loading ? (
          <p className="text-center py-10">Loading posts...</p>
        ) : (
          posts.map(post => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default HomePage;