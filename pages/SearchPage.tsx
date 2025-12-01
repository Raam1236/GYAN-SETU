
import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchUsers } from '../services/mockApi';
import { User } from '../types';
import { GoogleGenAI } from "@google/genai";

// Debounce function to limit API calls
function debounce<T extends (...args: any[]) => any>(func: T, delay: number): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return function(...args: Parameters<T>) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>;

const UserResultCard: React.FC<{user: User}> = ({ user }) => {
    const navigate = useNavigate();
    return (
        <div 
            onClick={() => navigate(`/profile/${user.id}`)}
            className="flex items-center p-3 bg-white rounded-lg shadow-sm hover:bg-gray-50 cursor-pointer transition-colors"
        >
            <img src={user.profilePicture} alt={user.username} className="w-12 h-12 rounded-full" />
            <div className="ml-4">
                <p className="font-bold">{user.firstName} {user.lastName}</p>
                <p className="text-sm text-text-secondary">@{user.username}</p>
            </div>
        </div>
    );
};

const SearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  
  const [geminiQuery, setGeminiQuery] = useState('');
  const [geminiResponse, setGeminiResponse] = useState('');
  const [geminiLoading, setGeminiLoading] = useState(false);

  // Debounced search function
  const debouncedSearch = useCallback(debounce(async (searchQuery: string) => {
    if (searchQuery.trim() === '') {
      setResults([]);
      return;
    }
    setLoading(true);
    const users = await searchUsers(searchQuery);
    setResults(users);
    setLoading(false);
  }, 300), []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    debouncedSearch(newQuery);
  };
  
  const handleGeminiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!geminiQuery) return;
    setGeminiLoading(true);
    setGeminiResponse('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `As an assistant for the Gyan Setu app, answer this user's question with concise advice. The user is looking for general wisdom before connecting with a human expert. Question: "${geminiQuery}"`,
      });
      setGeminiResponse(response.text);
    } catch (error) {
        console.error("Gemini API error:", error);
        setGeminiResponse("Sorry, I couldn't get advice right now. Please try again.");
    } finally {
        setGeminiLoading(false);
    }
  };

  return (
    <div className="p-4 max-w-lg mx-auto animate-fade-in">
      <div className="relative mb-6">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search for Gurus or skills..."
          value={query}
          onChange={handleInputChange}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      <div className="space-y-3">
        {loading && <p>Searching...</p>}
        {!loading && results.map(user => <UserResultCard key={user.id} user={user} />)}
        {!loading && query && results.length === 0 && <p>No users found.</p>}
      </div>
      
      <div className="mt-8 pt-6 border-t">
        <h2 className="text-xl font-bold text-center text-brand-dark mb-2">Get Quick Advice</h2>
        <p className="text-center text-sm text-text-secondary mb-4">Powered by AI, get an instant preliminary answer to your question.</p>
        <form onSubmit={handleGeminiSubmit} className="space-y-3">
          <textarea
            value={geminiQuery}
            onChange={(e) => setGeminiQuery(e.target.value)}
            placeholder="e.g., How do I start investing with a small amount?"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
            rows={3}
          />
          <button type="submit" disabled={geminiLoading} className="w-full bg-brand-secondary text-brand-dark font-bold py-2 rounded-lg hover:opacity-90 transition-opacity disabled:bg-gray-300">
            {geminiLoading ? 'Thinking...' : 'Ask AI'}
          </button>
        </form>
        {geminiResponse && (
            <div className="mt-4 p-4 bg-brand-light rounded-lg">
                <p className="text-text-primary whitespace-pre-wrap">{geminiResponse}</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
