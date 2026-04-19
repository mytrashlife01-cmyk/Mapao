import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const TwoFactorSetup = () => {
  const { user } = useAuth();
  const [otpauthUrl, setOtpauthUrl] = useState('');
  const [token, setToken] = useState('');
  const [enabled, setEnabled] = useState(user?.twoFactorEnabled);
  const [error, setError] = useState('');

  const handleEnable = async () => {
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/enable-2fa`, {}, { withCredentials: true });
      setOtpauthUrl(res.data.otpauth_url);
    } catch {
      setError('Failed to enable 2FA');
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/verify-2fa`, { token }, { withCredentials: true });
      setEnabled(true);
      setError('');
    } catch {
      setError('Invalid token');
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Two-Factor Authentication</h2>
      {enabled ? (
        <div className="text-green-600 font-semibold">2FA is enabled on your account.</div>
      ) : otpauthUrl ? (
        <form onSubmit={handleVerify} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Scan QR or use code:</label>
            <img src={`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(otpauthUrl)}&size=150x150`} alt="QR Code" className="mb-2" />
            <div className="text-xs break-all bg-gray-100 p-2 rounded">{otpauthUrl}</div>
          </div>
          <div>
            <label className="block mb-1">Enter 6-digit code from your app:</label>
            <input type="text" value={token} onChange={e => setToken(e.target.value)} className="border rounded px-3 py-2 w-32" required maxLength={6} />
          </div>
          <button type="submit" className="bg-pink-500 text-white px-4 py-2 rounded-full">Verify & Enable</button>
          {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
        </form>
      ) : (
        <button onClick={handleEnable} className="bg-pink-500 text-white px-4 py-2 rounded-full">Enable 2FA</button>
      )}
    </div>
  );
};

export default TwoFactorSetup;
