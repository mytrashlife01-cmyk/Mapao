import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const MagicLinkButton = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/magic-link`, { email });
      setSent(true);
      toast.success('Magic link sent! Check your email.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send magic link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSend} className="flex flex-col gap-2">
      <input
        type="email"
        required
        placeholder="Email address"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="rounded-lg border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-200"
        disabled={loading || sent}
      />
      <button
        type="submit"
        className="bg-pink-500 text-white rounded-full py-2 font-semibold hover:bg-pink-600 transition"
        disabled={loading || sent}
      >
        {sent ? 'Sent!' : loading ? 'Sending...' : 'Send Magic Link'}
      </button>
    </form>
  );
};

export default MagicLinkButton;
