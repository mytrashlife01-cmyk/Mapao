import React, { useState } from 'react';
import LoginForm from '../pages/Login';
import RegisterForm from '../pages/Register';
import AuthButtons from './AuthButtons';
import MagicLinkButton from './MagicLinkButton';

const AuthModal = ({ onClose }) => {
  const [tab, setTab] = useState('login');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex overflow-hidden animate-fadeIn">
        {/* Illustration column */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-pink-100 to-purple-100 w-1/2 p-8">
          <img src="/dribbble-auth-illustration.svg" alt="Welcome" className="w-48 mb-6" />
          <h2 className="text-2xl font-bold text-pink-600 mb-2">Welcome to Dribbble Blog</h2>
          <p className="text-pink-700 text-center">Create, share, and connect with the creative community.</p>
        </div>
        {/* Auth form column */}
        <div className="w-full md:w-1/2 p-8 flex flex-col">
          <button onClick={onClose} className="self-end text-gray-400 hover:text-pink-500 text-2xl">&times;</button>
          <div className="flex mb-6 mt-2">
            <button className={`flex-1 py-2 rounded-t-lg font-semibold ${tab==='login' ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-500'}`} onClick={()=>setTab('login')}>Login</button>
            <button className={`flex-1 py-2 rounded-t-lg font-semibold ${tab==='register' ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-500'}`} onClick={()=>setTab('register')}>Register</button>
            <button className={`flex-1 py-2 rounded-t-lg font-semibold ${tab==='social' ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-500'}`} onClick={()=>setTab('social')}>Social</button>
          </div>
          <div className="flex-1">
            {tab === 'login' && <LoginForm />}
            {tab === 'register' && <RegisterForm />}
            {tab === 'social' && (
              <div className="flex flex-col gap-4">
                <AuthButtons />
                <div className="flex items-center my-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="mx-2 text-gray-400">OR</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>
                <MagicLinkButton />
              </div>
            )}
          </div>
          <div className="mt-6 text-center text-gray-400 text-sm">
            <span>Continue as </span>
            <button className="text-pink-500 hover:underline">Guest</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
