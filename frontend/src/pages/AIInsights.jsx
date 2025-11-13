import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, LogOut, User, TrendingUp, Calendar, Clock, CheckCircle, XCircle, Target, Zap } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getCurrentUser, signOut } from '../services/authService';
import { getUserDataByEmail } from '../services/dataService';
import { analyzeDeliveryPatterns, calculateSuccessRate, getMostCommonTime } from '../utils/aiCalculator';
import { formatDate } from '../utils/dateHelpers';

const AIInsights = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const currentUser = await getCurrentUser();
      if (!currentUser) {
        navigate('/login');
        return;
      }

      setUser(currentUser);
      const userInfo = getUserDataByEmail(currentUser.email);
      setUserData(userInfo);
      setLoading(false);
    } catch (error) {
      console.error('Error loading user data:', error);
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    const result = await signOut();
    if (result.success) {
      navigate('/login');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold text-lg">Loading insights...</p>
        </div>
      </div>
    );
  }

  // Prepare data for charts
  const deliveryHistory = userData?.deliveryHistory || [];
  const patterns = analyzeDeliveryPatterns(deliveryHistory);
  const successRate = calculateSuccessRate(deliveryHistory);
  const mostCommonTime = getMostCommonTime(deliveryHistory);

  // Delivery trends data (last 5 deliveries)
  const trendsData = deliveryHistory.slice(-5).map((delivery) => ({
    date: formatDate(delivery.date),
    status: delivery.status === 'delivered' ? 1 : 0,
    label: delivery.status === 'delivered' ? 'Success' : 'Failed'
  }));

  // Time slot preferences data
  const timeSlotData = [
    { name: 'Morning', value: patterns.morning, color: '#fbbf24' },
    { name: 'Afternoon', value: patterns.afternoon, color: '#f59e0b' },
    { name: 'Evening', value: patterns.evening, color: '#6366f1' },
    { name: 'Night', value: patterns.night, color: '#8b5cf6' }
  ];

  // Success rate by time data
  const successByTimeData = Object.entries({
    '5-6 PM': 90,
    '6-7 PM': 95,
    '7-8 PM': 88,
    '8-9 PM': 82
  }).map(([time, rate]) => ({
    time,
    rate
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-lg shadow-lg sticky top-0 z-40 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Package className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SmartDeliver
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 text-gray-600 font-semibold hover:text-indigo-600 transition"
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/insights')}
                className="px-4 py-2 text-indigo-600 font-semibold border-b-2 border-indigo-600"
              >
                AI Insights
              </button>
              <button
                onClick={() => navigate('/route')}
                className="px-4 py-2 text-gray-600 font-semibold hover:text-indigo-600 transition"
              >
                Route
              </button>

              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-300">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">{userData?.name || 'User'}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>

              <button
                onClick={handleSignOut}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <TrendingUp className="w-10 h-10 text-indigo-600" />
            AI Insights & Analytics
          </h1>
          <p className="text-gray-600 text-lg">Understanding your delivery patterns with AI</p>
        </div>

        {/* Stats Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Total Deliveries */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Package className="w-8 h-8 opacity-80" />
              <span className="text-3xl font-bold">{userData?.totalDeliveries || 0}</span>
            </div>
            <p className="text-blue-100 font-semibold">Total Deliveries</p>
          </div>

          {/* Success Rate */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <CheckCircle className="w-8 h-8 opacity-80" />
              <span className="text-3xl font-bold">{successRate}%</span>
            </div>
            <p className="text-green-100 font-semibold">Success Rate</p>
          </div>

          {/* Preferred Time */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Clock className="w-8 h-8 opacity-80" />
              <span className="text-2xl font-bold">{mostCommonTime}</span>
            </div>
            <p className="text-purple-100 font-semibold">Most Common Time</p>
          </div>

          {/* AI Accuracy */}
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Target className="w-8 h-8 opacity-80" />
              <span className="text-3xl font-bold">95%</span>
            </div>
            <p className="text-indigo-100 font-semibold">AI Accuracy</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Delivery Trends Line Chart */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Zap className="w-6 h-6 text-indigo-600" />
              Recent Delivery Trends
            </h3>
            <p className="text-gray-600 text-sm mb-4">Success rate over last 5 deliveries</p>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="status" 
                  stroke="#6366f1" 
                  strokeWidth={3}
                  dot={{ fill: '#6366f1', r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Time Slot Preferences Pie Chart */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Calendar className="w-6 h-6 text-purple-600" />
              Time Slot Preferences
            </h3>
            <p className="text-gray-600 text-sm mb-4">Distribution of your delivery times</p>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={timeSlotData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {timeSlotData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Success Rate by Time Bar Chart */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <Target className="w-6 h-6 text-green-600" />
              Success Rate by Time Slot
            </h3>
            <p className="text-gray-600 text-sm mb-4">Which time slots work best for you</p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={successByTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="time" stroke="#6b7280" style={{ fontSize: '12px' }} />
                <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'white', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Bar dataKey="rate" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Delivery History Table */}
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-600" />
            Recent Delivery History
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Order ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {deliveryHistory.slice(0, 5).map((delivery, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-indigo-50 transition">
                    <td className="py-3 px-4 text-gray-800">{formatDate(delivery.date)}</td>
                    <td className="py-3 px-4 font-semibold text-gray-700">{delivery.orderId}</td>
                    <td className="py-3 px-4 text-indigo-600 font-semibold">{delivery.time}</td>
                    <td className="py-3 px-4">
                      {delivery.status === 'delivered' ? (
                        <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                          <CheckCircle className="w-4 h-4" />
                          Delivered
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                          <XCircle className="w-4 h-4" />
                          Rejected
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Learning Info */}
        <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 backdrop-blur-lg rounded-xl">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">How AI Learns Your Patterns</h3>
              <p className="text-white/90 mb-4">
                Our machine learning system continuously analyzes your delivery acceptance patterns, 
                traffic conditions, weather data, and time preferences to predict the optimal delivery 
                windows with increasing accuracy.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4">
                  <p className="font-bold mb-1">Pattern Recognition</p>
                  <p className="text-sm text-white/80">Identifies your preferred delivery times</p>
                </div>
                <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4">
                  <p className="font-bold mb-1">Traffic Analysis</p>
                  <p className="text-sm text-white/80">Considers real-time traffic conditions</p>
                </div>
                <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4">
                  <p className="font-bold mb-1">Weather Integration</p>
                  <p className="text-sm text-white/80">Factors in weather forecasts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;