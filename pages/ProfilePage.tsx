import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchUser, MOCK_USERS } from '../services/mockApi';
import { User, AccountType } from '../types';

const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>;
const VideoIcon = (props: React.SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}><path strokeLinecap="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z" /></svg>;

const ProfilePage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const { user: currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [profileUser, setProfileUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      if (userId) {
        const fetchedUser = await fetchUser(userId);
        setProfileUser(fetchedUser || null);
      }
      setLoading(false);
    };
    loadUser();
  }, [userId]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const isOwnProfile = currentUser?.id === profileUser?.id;

  if (loading) return <div className="p-4 text-center">Loading profile...</div>;
  if (!profileUser) return <div className="p-4 text-center">User not found.</div>;

  return (
    <div className="p-4 animate-fade-in">
      <div className="max-w-lg mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex flex-col items-center sm:flex-row sm:items-start">
          <img src={profileUser.profilePicture} alt={profileUser.firstName} className="w-24 h-24 rounded-full border-4 border-brand-primary" />
          <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
            <h2 className="text-2xl font-bold">{profileUser.firstName} {profileUser.lastName}</h2>
            <p className="text-sm text-text-secondary">@{profileUser.username}</p>
            <p className="mt-2 text-md text-text-primary">{profileUser.bio}</p>
          </div>
        </div>

        {!isOwnProfile && profileUser.accountType === AccountType.Guru && (
            <div className="mt-6 flex justify-center sm:justify-start sm:ml-32 space-x-2">
                <button className="flex items-center space-x-2 px-3 py-2 text-sm bg-gray-100 font-semibold text-text-primary rounded-md hover:bg-gray-200 transition-colors">
                    <PhoneIcon className="w-4 h-4" />
                    <span>Call</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-2 text-sm bg-gray-100 font-semibold text-text-primary rounded-md hover:bg-gray-200 transition-colors">
                    <VideoIcon className="w-4 h-4" />
                    <span>Video</span>
                </button>
            </div>
        )}

        <div className="mt-6 border-t pt-4">
          {profileUser.accountType === AccountType.Guru ? (
            <div>
              <h3 className="font-bold text-lg mb-2">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {profileUser.skills?.map(skill => <span key={skill} className="bg-brand-light text-brand-dark text-sm font-semibold px-3 py-1 rounded-full">{skill}</span>)}
              </div>
              {isOwnProfile && (
                <div className="mt-4">
                    <h3 className="font-bold text-lg mb-2">Bank Details for Gurudakshina</h3>
                    <p className="text-sm text-text-secondary">Add your bank details to receive payments.</p>
                    <button className="mt-2 text-sm text-brand-primary font-semibold">Add Details</button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <h3 className="font-bold text-lg mb-2">Following Gurus</h3>
              <div className="flex -space-x-2">
                {profileUser.following.map(id => MOCK_USERS.find(u => u.id === id)).map(guru =>
                  guru && <img key={guru.id} src={guru.profilePicture} title={guru.username} className="w-10 h-10 rounded-full border-2 border-white" />
                )}
              </div>
            </div>
          )}
        </div>
        
        {isOwnProfile && (
            <div className="mt-6 border-t pt-4 flex flex-col space-y-2">
                <button className="text-left text-text-secondary hover:text-text-primary">Edit Profile</button>
                <button className="text-left text-text-secondary hover:text-text-primary">Support</button>
                <button className="text-left text-text-secondary hover:text-text-primary">Settings</button>
                <button onClick={handleLogout} className="text-left text-red-500 font-semibold hover:text-red-700">Logout</button>
            </div>
        )}

      </div>
    </div>
  );
};

export default ProfilePage;
