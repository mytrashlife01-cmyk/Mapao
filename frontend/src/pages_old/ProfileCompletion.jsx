import React from 'react';
import { useAuth } from '../context/AuthContext';

const steps = [
  { label: 'Add profile picture', key: 'avatar' },
  { label: 'Write bio', key: 'bio' },
  { label: 'Connect social accounts', key: 'authProviders' },
  { label: 'Create first blog post', key: 'firstPost' }
];

const ProfileCompletion = () => {
  const { user } = useAuth();
  let completed = 0;
  if (user?.avatar) completed++;
  if (user?.bio) completed++;
  if (user?.authProviders && user.authProviders.length > 1) completed++;
  if (user?.posts && user.posts.length > 0) completed++;
  const percent = (completed / steps.length) * 100;

  return (
    <div className="max-w-lg mx-auto mt-10 glass-card p-8 border-2 border-white/50">
      <h2 className="text-2xl font-bold mb-4">Complete Your Profile</h2>
      <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
        <div className="bg-pink-500 h-3 rounded-full transition-all" style={{ width: `${percent}%` }} />
      </div>
      <ul className="space-y-3">
        {steps.map((step, idx) => (
          <li key={step.key} className="flex items-center gap-3">
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${completed > idx ? 'bg-pink-500 text-white' : 'bg-gray-300 text-gray-500'}`}>{completed > idx ? '✓' : idx + 1}</span>
            <span className={completed > idx ? 'line-through text-gray-400' : ''}>{step.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProfileCompletion;
