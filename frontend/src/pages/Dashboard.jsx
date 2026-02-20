import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const [name, setName] = useState(localStorage.getItem('userName') || 'User');
  const [balance, setBalance] = useState(null);
  const [credits, setCredits] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/user/dashboard');
        setName(response.data.user.name);
        localStorage.setItem('userName', response.data.user.name);
      } catch (err) {
        if (err.response?.status === 401) {
          logout();
        }
      }
    };

    fetchProfile();
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    navigate('/login');
  };

  const fetchBalance = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await api.get('/user/balance');
      setBalance(response.data.balance);
    } catch (err) {
      handleProtectedErrors(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCredits = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await api.get('/user/credits');
      setCredits(response.data.credits);
    } catch (err) {
      handleProtectedErrors(err);
    } finally {
      setLoading(false);
    }
  };

  const handleProtectedErrors = (err) => {
    if (err.response?.status === 401) {
      setError('Session expired. Please log in again.');
      logout();
    } else {
      setError(err.response?.data?.message || 'Request failed.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Welcome, {name}</h1>
          <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="flex gap-4 flex-wrap mb-6">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300"
            onClick={fetchBalance}
            disabled={loading}
          >
            Bank Balance
          </button>
          <button
            className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 disabled:bg-emerald-300"
            onClick={fetchCredits}
            disabled={loading}
          >
            Credits
          </button>
        </div>

        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</p>}

        <div className="grid sm:grid-cols-2 gap-4">
          <div className="bg-slate-50 border rounded-xl p-5">
            <h2 className="text-lg font-semibold mb-2">Balance</h2>
            <p className="text-2xl font-bold text-blue-700">{balance !== null ? `$${balance}` : '---'}</p>
          </div>

          <div className="bg-slate-50 border rounded-xl p-5">
            <h2 className="text-lg font-semibold mb-2">Credits</h2>
            <p className="text-2xl font-bold text-emerald-700">{credits !== null ? credits : '---'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
