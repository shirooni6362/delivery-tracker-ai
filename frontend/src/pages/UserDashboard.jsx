import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Clock, MapPin, TrendingUp, LogOut, User, Bell, CheckCircle, XCircle } from 'lucide-react';
import { getCurrentUser, signOut } from '../services/authService';
import { getUserDataByEmail, getCurrentDelivery } from '../services/dataService';
import { predictBestDeliveryTime, calculateTimeMatch } from '../utils/aiCalculator';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [delivery, setDelivery] = useState(null);
  const [aiPrediction, setAiPrediction] = useState(null);
  const [manualTime, setManualTime] = useState('');
  const [manualTimeMatch, setManualTimeMatch] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMessage, setNotificationMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      // Get authenticated user
      const currentUser = await getCurrentUser();
      if (!currentUser) {
        navigate('/login');
        return;
      }

      setUser(currentUser);

      // Get user data from mock data
      const userInfo = getUserDataByEmail(currentUser.email);
      setUserData(userInfo);

      // Get current delivery
      const currentDelivery = getCurrentDelivery(userInfo.id);
      setDelivery(currentDelivery);

      // Get AI prediction
      if (currentDelivery) {
        const prediction = predictBestDeliveryTime(
          userInfo,
          currentDelivery.trafficStatus,
          currentDelivery.weatherStatus
        );
        setAiPrediction(prediction);
      }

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

  const handleManualTimeChange = (time) => {
    setManualTime(time);
    if (time && userData && delivery) {
      const match = calculateTimeMatch(
        userData,
        time,
        delivery.trafficStatus,
        delivery.weatherStatus
      );
      setManualTimeMatch(match);
    } else {
      setManualTimeMatch(null);
    }
  };

  const handleConfirmDelivery = (selectedTime, confidence) => {
    setNotificationMessage(`✓ Delivery confirmed for ${selectedTime} (${confidence}% match)`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold text-lg">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in">
          <div className="bg-white rounded-lg shadow-2xl border-l-4 border-green-500 p-4 flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-500" />
            <p className="font-semibold text-gray-800">{notificationMessage}</p>
          </div>
        </div>
      )}

      {/* Modern Navbar with Glassmorphism */}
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
              {/* Navigation Links */}
              <button
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 text-indigo-600 font-semibold border-b-2 border-indigo-600"
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/insights')}
                className="px-4 py-2 text-gray-600 font-semibold hover:text-indigo-600 transition"
              >
                AI Insights
              </button>
              <button
                onClick={() => navigate('/route')}
                className="px-4 py-2 text-gray-600 font-semibold hover:text-indigo-600 transition"
              >
                Route
              </button>

              {/* User Profile */}
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-300">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">{userData?.name || 'User'}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Sign Out */}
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
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {userData?.name?.split(' ')[0] || 'User'}! 👋
          </h1>
          <p className="text-gray-600 text-lg">Your delivery is on the way. Here's what we recommend.</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - AI Prediction Card */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-white/20 backdrop-blur-lg rounded-xl">
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">AI Recommended Time</h2>
                    <p className="text-white/80">Based on your patterns & real-time data</p>
                  </div>
                </div>

                {aiPrediction && (
                  <>
                    <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 mb-6">
                      <div className="flex items-end justify-between mb-4">
                        <div>
                          <p className="text-white/80 text-sm mb-1">Best Time Slot</p>
                          <p className="text-5xl font-bold">{aiPrediction.bestTime.time}</p>
                        </div>
                        <div className="text-right">
                          <div className="inline-flex items-center gap-2 bg-green-400 text-green-900 px-4 py-2 rounded-full font-bold text-lg">
                            <CheckCircle className="w-5 h-5" />
                            {aiPrediction.bestTime.confidence}% Match
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-white/90 mb-4">
                        <Clock className="w-4 h-4" />
                        <p className="text-sm">{aiPrediction.bestTime.reason}</p>
                      </div>

                      <div className="flex gap-3 text-sm">
                        <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-lg">
                          <span>🚦</span>
                          <span>Traffic: {aiPrediction.bestTime.traffic}</span>
                        </div>
                        <div className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-lg">
                          <span>☀️</span>
                          <span>Weather: {aiPrediction.bestTime.weather}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleConfirmDelivery(aiPrediction.bestTime.time, aiPrediction.bestTime.confidence)}
                      className="w-full bg-white text-indigo-600 py-4 rounded-xl font-bold text-lg hover:bg-white/90 transition-all transform hover:scale-105 shadow-xl"
                    >
                      ✓ Confirm This Time
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Alternative Slots */}
            {aiPrediction && (
              <div className="mt-6 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Alternative Time Slots</h3>
                <div className="space-y-3">
                  {aiPrediction.alternatives.map((slot, idx) => (
                    <div
                      key={idx}
                      className="bg-gradient-to-r from-gray-50 to-indigo-50 rounded-xl p-4 hover:shadow-md transition-all cursor-pointer group border border-gray-200 hover:border-indigo-300"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Clock className="w-5 h-5 text-indigo-600" />
                            <span className="font-bold text-lg text-gray-900">{slot.time}</span>
                            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
                              {slot.confidence}% match
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 ml-8">{slot.reason}</p>
                        </div>
                        <button
                          onClick={() => handleConfirmDelivery(slot.time, slot.confidence)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700"
                        >
                          Select
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Manual Time Entry */}
            <div className="mt-6 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Or Choose Your Own Time</h3>
              <div className="flex gap-3">
                <select
                  value={manualTime}
                  onChange={(e) => handleManualTimeChange(e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition font-semibold"
                >
                  <option value="">Select a time...</option>
                  <option value="9:00 AM">9:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="3:00 PM">3:00 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="5:00 PM">5:00 PM</option>
                  <option value="5:30 PM">5:30 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                  <option value="6:30 PM">6:30 PM</option>
                  <option value="7:00 PM">7:00 PM</option>
                  <option value="7:30 PM">7:30 PM</option>
                  <option value="8:00 PM">8:00 PM</option>
                  <option value="8:30 PM">8:30 PM</option>
                  <option value="9:00 PM">9:00 PM</option>
                </select>
                {manualTimeMatch !== null && (
                  <button
                    onClick={() => handleConfirmDelivery(manualTime, manualTimeMatch)}
                    className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition"
                  >
                    Confirm
                  </button>
                )}
              </div>
              
              {manualTimeMatch !== null && (
                <div className="mt-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border-2 border-indigo-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">AI Match Score for {manualTime}</p>
                      <p className="text-2xl font-bold text-indigo-600">{manualTimeMatch}%</p>
                    </div>
                    <div className="text-right">
                      {manualTimeMatch >= 80 ? (
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Excellent Match
                        </span>
                      ) : manualTimeMatch >= 60 ? (
                        <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Good Match
                        </span>
                      ) : (
                        <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                          Low Match
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Package Info & Stats */}
          <div className="space-y-6">
            {/* Current Package Card */}
            {delivery && (
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Package className="w-6 h-6 text-indigo-600" />
                  <h3 className="text-lg font-bold text-gray-900">Current Package</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="font-bold text-gray-900">{delivery.orderId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Product</p>
                    <p className="font-semibold text-gray-900">{delivery.productName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                      {delivery.status === 'in_transit' ? 'In Transit' : 'Scheduled'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Distance</p>
                    <p className="font-semibold text-gray-900">{delivery.distance}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Current Location</p>
                    <div className="flex items-center gap-2 mt-1">
                      <MapPin className="w-4 h-4 text-indigo-600" />
                      <p className="text-sm font-semibold text-gray-900">{delivery.currentLocation}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Your Stats</h3>
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <p className="text-sm text-gray-600 mb-1">Success Rate</p>
                  <p className="text-3xl font-bold text-green-600">{userData?.successRate}%</p>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
                  <p className="text-sm text-gray-600 mb-1">Total Deliveries</p>
                  <p className="text-3xl font-bold text-blue-600">{userData?.totalDeliveries}</p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <p className="text-sm text-gray-600 mb-1">Preferred Time</p>
                  <p className="text-2xl font-bold text-purple-600">{userData?.preferredTimes?.[0] || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;