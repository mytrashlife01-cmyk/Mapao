import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SessionManagement = () => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const fetchSessions = async () => {
      const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/auth/sessions`, { withCredentials: true });
      setSessions(res.data.sessions || []);
    };
    fetchSessions();
  }, []);

  const revokeSession = async (id) => {
    await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/auth/sessions/${id}`, { withCredentials: true });
    setSessions(sessions.filter(s => s.id !== id));
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Active Sessions</h2>
      <ul className="divide-y">
        {sessions.map(s => (
          <li key={s.id} className="flex items-center justify-between py-4">
            <div>
              <span className="font-semibold">Session</span>
              <span className="ml-2 text-gray-500 text-sm">Last login: {s.lastLogin ? new Date(s.lastLogin).toLocaleString() : 'N/A'}</span>
            </div>
            <button
              className="bg-gray-200 text-gray-700 px-4 py-1 rounded-full hover:bg-gray-300"
              onClick={() => revokeSession(s.id)}
            >
              Revoke
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SessionManagement;
