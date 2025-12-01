
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { AccountType } from '../types';

type FormState = 'signin' | 'signup' | 'forgot';

const LoginPage: React.FC = () => {
  const [formState, setFormState] = useState<FormState>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [accountType, setAccountType] = useState<AccountType>(AccountType.Shishya);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, signup } = useAuth();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const user = await login(email, password);
    if (!user) {
      setError('Invalid email or password.');
    }
    setLoading(false);
  };
  
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await signup({ firstName, lastName, email, username: `${firstName}${lastName}`, accountType });
    // Navigation will happen automatically from App.tsx
    setLoading(false);
  };

  const renderForm = () => {
    switch (formState) {
      case 'signup':
        return (
          <form onSubmit={handleSignUp} className="space-y-4 animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-brand-dark">Create Your Account</h2>
            <div className="flex gap-4">
               <input type="text" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
               <input type="text" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
            </div>
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
            <div className="space-y-2">
                <p className="font-semibold text-gray-700">I am a:</p>
                <div className="flex gap-4">
                    <label className="flex items-center p-3 border rounded-lg cursor-pointer flex-1 justify-center has-[:checked]:bg-brand-light has-[:checked]:border-brand-primary">
                        <input type="radio" name="accountType" value={AccountType.Shishya} checked={accountType === AccountType.Shishya} onChange={() => setAccountType(AccountType.Shishya)} className="sr-only" />
                        <span>Shishya (Learner)</span>
                    </label>
                    <label className="flex items-center p-3 border rounded-lg cursor-pointer flex-1 justify-center has-[:checked]:bg-brand-light has-[:checked]:border-brand-primary">
                        <input type="radio" name="accountType" value={AccountType.Guru} checked={accountType === AccountType.Guru} onChange={() => setAccountType(AccountType.Guru)} className="sr-only" />
                        <span>Guru (Expert)</span>
                    </label>
                </div>
            </div>
            <button type="submit" disabled={loading} className="w-full bg-brand-primary text-white py-2 rounded-lg font-semibold hover:bg-brand-dark transition-colors disabled:bg-gray-400">{loading ? 'Creating...' : 'Sign Up'}</button>
            <p className="text-center text-sm">Already have an account? <button type="button" onClick={() => setFormState('signin')} className="text-brand-primary font-semibold">Sign In</button></p>
          </form>
        );
      case 'forgot':
         return (
          <form className="space-y-4 animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-brand-dark">Forgot Password</h2>
            <p className="text-center text-sm text-gray-600">Enter your email and we'll send you a link to reset your password.</p>
            <input type="email" placeholder="Email" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
            <button type="submit" className="w-full bg-brand-primary text-white py-2 rounded-lg font-semibold hover:bg-brand-dark transition-colors">Send Reset Link</button>
            <p className="text-center text-sm"><button type="button" onClick={() => setFormState('signin')} className="text-brand-primary font-semibold">Back to Sign In</button></p>
          </form>
        );
      case 'signin':
      default:
        return (
          <form onSubmit={handleSignIn} className="space-y-4 animate-fade-in">
            <h2 className="text-3xl font-bold text-center text-brand-dark">Welcome Back!</h2>
            <input type="email" placeholder="Email or Username" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary" />
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2"><input type="checkbox" className="rounded text-brand-primary focus:ring-brand-primary" /> Remember me</label>
              <button type="button" onClick={() => setFormState('forgot')} className="text-brand-primary font-semibold">Forgot Password?</button>
            </div>
            <button type="submit" disabled={loading} className="w-full bg-brand-primary text-white py-2 rounded-lg font-semibold hover:bg-brand-dark transition-colors disabled:bg-gray-400">{loading ? 'Signing In...' : 'Sign In'}</button>
            <p className="text-center text-sm">Don't have an account? <button type="button" onClick={() => setFormState('signup')} className="text-brand-primary font-semibold">Sign Up</button></p>
          </form>
        );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-light p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <h1 className="text-4xl font-extrabold text-center text-brand-primary">Gyan Setu</h1>
        {error && <p className="text-red-500 text-sm text-center bg-red-100 p-2 rounded-md">{error}</p>}
        {renderForm()}
      </div>
    </div>
  );
};

export default LoginPage;
