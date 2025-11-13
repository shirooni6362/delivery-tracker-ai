import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Users, TrendingUp, Activity, Shield, Lock, Eye, EyeOff, Download, Search, Clock } from 'lucide-react';
import { getAllUsers, getAllDeliveries, getSystemStats } from '../services/dataService';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Admin password (hardcoded for demo)
  const ADMIN_PASSWORD = 'admin123';

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        setIsAuthenticated(true);
        setError('');
      } else {
        setError('Invalid password. Try: admin123');
      }
      setLoading(false);
    }, 500);
  };

  // Get all data
  const allUsers = getAllUsers();
  const allDeliveries = getAllDeliveries();
  const systemStats = getSystemStats();

  // Filter users based on search
  const filteredUsers = allUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate additional stats
  const activeDeliveries = allDeliveries.filter(d => d.status === 'in_transit').length;
  const scheduledDeliveries = allDeliveries.filter(d => d.status === 'scheduled').length;

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-4 bg-white/10 backdrop-blur-lg rounded-2xl">
                <Shield className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Access</h1>
            <p className="text-gray-300">Enter password to view system dashboard</p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-white mb-2">
                  Admin Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full pl-10 pr-12 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none transition"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-white text-indigo-900 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-indigo-900 border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Shield className="w-5 h-5" />
                    <span>Access Dashboard</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 bg-blue-500/20 border border-blue-500/30 rounded-lg p-4">
              <p className="text-blue-200 text-sm">
                <strong>Demo Password:</strong> admin123
              </p>
            </div>
          </div>

          <div className="text-center mt-6">
            <button
              onClick={() => navigate('/')}
              className="text-white hover:text-gray-300 font-semibold"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900">
      <div className="bg-white/10 backdrop-blur-lg border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-white" />
              <div>
                <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
                <p className="text-xs text-gray-300">System Overview</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="text-white hover:text-gray-300 font-semibold text-sm"
              >
                View Website
              </button>
              <button
                onClick={() => setIsAuthenticated(false)}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
              >
                <Lock className="w-4 h-4" />
                Lock Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">System Overview</h2>
          <p className="text-gray-300">Monitor all users and deliveries in real-time</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Users className="w-10 h-10 text-white opacity-80" />
              <span className="text-4xl font-bold text-white">{systemStats.totalUsers}</span>
            </div>
            <p className="text-blue-100 font-semibold text-lg">Total Users</p>
            <p className="text-blue-200 text-sm mt-1">Active accounts</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Package className="w-10 h-10 text-white opacity-80" />
              <span className="text-4xl font-bold text-white">{systemStats.totalDeliveries}</span>
            </div>
            <p className="text-green-100 font-semibold text-lg">Total Deliveries</p>
            <p className="text-green-200 text-sm mt-1">All time</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Activity className="w-10 h-10 text-white opacity-80" />
              <span className="text-4xl font-bold text-white">{activeDeliveries}</span>
            </div>
            <p className="text-purple-100 font-semibold text-lg">Active Now</p>
            <p className="text-purple-200 text-sm mt-1">In transit</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="w-10 h-10 text-white opacity-80" />
              <span className="text-4xl font-bold text-white">{systemStats.avgSuccessRate}%</span>
            </div>
            <p className="text-orange-100 font-semibold text-lg">Avg Success Rate</p>
            <p className="text-orange-200 text-sm mt-1">Across all users</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">All Users</h3>
              <p className="text-gray-300 text-sm">Manage and monitor user accounts</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search users..."
                  className="pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-white/50 outline-none transition"
                />
              </div>

              <button className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="text-left py-4 px-4 font-semibold text-gray-300 text-sm">USER</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300 text-sm">LOCATION</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300 text-sm">DELIVERIES</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300 text-sm">SUCCESS RATE</th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-300 text-sm">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-white/10 hover:bg-white/5 transition"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-sm">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-white">{user.name}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-gray-300">{user.location}</td>
                    <td className="py-4 px-4">
                      <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm font-semibold">
                        {user.totalDeliveries}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-white font-semibold">{user.successRate}%</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-xs font-semibold">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;