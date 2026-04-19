import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const providers = [
  { name: 'Google', key: 'google' },
  { name: 'GitHub', key: 'github' },
  { name: 'Twitter', key: 'twitter' },
  { name: 'Apple', key: 'apple' }
];

const Settings = () => {
  const { user, fetchUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [linked, setLinked] = useState([]);

  const providerLabels = {
    google: 'Google',
    github: 'GitHub',
    twitter: 'Twitter',
    apple: 'Apple'
  };

  useEffect(() => {
    if (user?.authProviders) {
      setLinked(user.authProviders.map(p => p.provider));
    }
  }, [user]);

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const linkedProvider = search.get('linked');
    const token = search.get('token');
    if (linkedProvider) {
      toast.success(`${providerLabels[linkedProvider] || linkedProvider} connected!`);
      fetchUser();
      window.history.replaceState({}, '', window.location.pathname);
    }
    if (token) {
      toast.success('Logged in via OAuth!');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, [fetchUser]);

  const handleConnect = (provider) => {
    const token = localStorage.getItem('token') || sessionStorage.getItem('token') || '';
    const url = `${process.env.NEXT_PUBLIC_API_URL}/auth/connect/${provider}${token ? `?token=${encodeURIComponent(token)}` : ''}`;
    window.location.assign(url);
  };

  const handleDisconnect = async (provider) => {
    setLoading(true);
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/auth/disconnect/${provider}`, { withCredentials: true });
      await fetchUser();
    } catch (error) {
      console.error('Disconnect failed', error);
      toast.error('Failed to disconnect provider');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-12 p-6 rounded-3xl shadow-2xl bg-white/80 backdrop-blur-xl border border-white/30">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Connected Accounts</h2>
        <p className="mt-2 text-sm text-slate-500">Link external providers for quick login and account recovery.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {providers.map(p => {
          const isConnected = linked.includes(p.key);
          const providerInfo = user?.authProviders?.find(ap => ap.provider === p.key);

          const providerStyles = {
            google: 'from-red-400 to-red-600',
            github: 'from-gray-600 to-black',
            twitter: 'from-sky-400 to-blue-600',
            apple: 'from-slate-500 to-slate-700'
          };

          return (
            <div
              key={p.key}
              className={`rounded-2xl border border-slate-200 bg-gradient-to-br p-4 ${providerStyles[p.key]} bg-opacity-10 hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{providerLabels[p.key] || p.name}</h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {isConnected ? `Connected as ${providerInfo?.providerId || 'linked account'}` : 'Not connected'}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${isConnected ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-slate-600'}`}
                >
                  {isConnected ? 'Linked' : 'Not linked'}
                </span>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${isConnected ? 'bg-white text-slate-700 border border-gray-300 hover:bg-slate-100' : 'bg-indigo-600 text-white shadow-lg hover:bg-indigo-700'}`}
                  onClick={() => (isConnected ? handleDisconnect(p.key) : handleConnect(p.key))}
                  disabled={loading}
                >
                  {isConnected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Settings;
