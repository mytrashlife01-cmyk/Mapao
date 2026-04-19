import React from 'react';
import { FaGoogle, FaGithub, FaTwitter, FaApple } from 'react-icons/fa';

// OAuth providers - commented out until credentials are configured
const providers = [
  // {
  //   name: 'Google',
  //   className: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
  //   icon: <FaGoogle className="text-red-500" />, url: `${process.env.NEXT_PUBLIC_API_URL}/auth/google`
  // },
  // {
  //   name: 'GitHub',
  //   className: 'bg-gray-900 text-white hover:bg-gray-800',
  //   icon: <FaGithub />, url: `${process.env.NEXT_PUBLIC_API_URL}/auth/github`
  // },
  // {
  //   name: 'Twitter',
  //   className: 'bg-blue-500 text-white hover:bg-blue-600',
  //   icon: <FaTwitter />, url: `${process.env.NEXT_PUBLIC_API_URL}/auth/twitter`
  // },
  // {
  //   name: 'Apple',
  //   className: 'bg-black text-white hover:bg-gray-900',
  //   icon: <FaApple />, url: `${process.env.NEXT_PUBLIC_API_URL}/auth/apple`
  // }
];

const handleSocial = (url) => {
  window.location.href = url;
};

const AuthButtons = () => (
  <div className="flex flex-col gap-3">
    {providers.length === 0 && (
      <p className="text-sm text-gray-500 text-center">OAuth providers not configured yet</p>
    )}
    {providers.map(p => (
      <button
        key={p.name}
        onClick={() => handleSocial(p.url)}
        className={`flex items-center justify-center gap-3 py-2 rounded-full font-semibold shadow-sm transition ${p.className}`}
      >
        {p.icon}
        Continue with {p.name}
      </button>
    ))}
  </div>
);

export default AuthButtons;
