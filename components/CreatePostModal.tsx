
import React, { useState } from 'react';
import { PostType } from '../types';
import { usePosts } from '../contexts/PostContext';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreatePostModal: React.FC<CreatePostModalProps> = ({ isOpen, onClose }) => {
  const [postType, setPostType] = useState<PostType>(PostType.Blog);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { createPost } = usePosts();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content) return;
    setIsSubmitting(true);

    try {
      await createPost({
        type: postType,
        title: postType === PostType.Blog ? title : undefined,
        content: content,
      });
      // Reset form
      setTitle('');
      setContent('');
      onClose();
    } catch (error) {
      console.error("Failed to create post", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderFormFields = () => {
    switch (postType) {
      case PostType.Image:
        return (
          <input
            type="text"
            placeholder="Enter image URL..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        );
      case PostType.Video:
        return (
          <input
            type="text"
            placeholder="Enter video URL..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        );
      case PostType.Blog:
      default:
        return (
          <>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
            <textarea
              placeholder="Write your article..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 animate-fade-in" onClick={onClose}>
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4 animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4 text-text-primary">Create a New Post</h2>
        
        <div className="flex space-x-2 mb-4 border-b">
          {(Object.values(PostType)).map(type => (
            <button 
              key={type}
              onClick={() => setPostType(type)}
              className={`px-4 py-2 text-sm font-medium capitalize transition-colors duration-200 ${postType === type ? 'border-b-2 border-brand-primary text-brand-primary' : 'text-gray-500'}`}
            >
              {type.toLowerCase()}
            </button>
          ))}
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {renderFormFields()}
          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md text-gray-600 bg-gray-100 hover:bg-gray-200">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting || !content} className="px-4 py-2 rounded-md text-white bg-brand-primary hover:bg-brand-dark disabled:bg-gray-400">
              {isSubmitting ? 'Posting...' : 'Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
