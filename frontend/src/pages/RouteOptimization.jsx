import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, LogOut, User, MapPin, Navigation, Clock, Zap, TrendingDown, CheckCircle, AlertCircle, Truck } from 'lucide-react';
import { getCurrentUser, signOut } from '../services/authService';
import { getUserDataByEmail, getCurrentDelivery } from '../services/dataService';
import { calculateETA } from '../utils/aiCalculator';

const RouteOptimization = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [delivery, setDelivery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStopIndex, setCurrentStopIndex] = useState(2); // Simulating current position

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
      
      const currentDelivery = getCurrentDelivery(userInfo.id);
      setDelivery(currentDelivery);
      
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
          <p className="text-gray-600 font-semibold text-lg">Loading route...</p>
        </div>
      </div>
    );
  }

  // Calculate route metrics
  const totalStops = delivery?.deliveryRoute?.length || 4;
  const completedStops = delivery?.deliveryRoute?.filter(stop => stop.status === 'completed').length || 2;
  const progressPercentage = (completedStops / totalStops) * 100;
  
  // Parse distance (remove 'km' and convert to number)
  const distanceValue = parseFloat(delivery?.distance?.replace(' km', '') || '0');
  const estimatedTime = calculateETA(distanceValue, delivery?.trafficStatus || 'low');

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
                className="px-4 py-2 text-gray-600 font-semibold hover:text-indigo-600 transition"
              >
                AI Insights
              </button>
              <button
                onClick={() => navigate('/route')}
                className="px-4 py-2 text-indigo-600 font-semibold border-b-2 border-indigo-600"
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
            <Navigation className="w-10 h-10 text-indigo-600" />
            Dynamic Route Optimization
          </h1>
          <p className="text-gray-600 text-lg">Real-time route adjustments for faster delivery</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Total Distance */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <MapPin className="w-8 h-8 opacity-80" />
              <span className="text-3xl font-bold">{delivery?.distance || 'N/A'}</span>
            </div>
            <p className="text-blue-100 font-semibold">Total Distance</p>
            <p className="text-xs text-blue-200 mt-1">↓ 2.1 km saved</p>
          </div>

          {/* Estimated Time */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <Clock className="w-8 h-8 opacity-80" />
              <span className="text-3xl font-bold">{estimatedTime} min</span>
            </div>
            <p className="text-green-100 font-semibold">Estimated Time</p>
            <p className="text-xs text-green-200 mt-1">↓ 12 mins faster</p>
          </div>

          {/* Traffic Status */}
          <div className={`bg-gradient-to-br ${
            delivery?.trafficStatus === 'low' ? 'from-green-500 to-green-600' :
            delivery?.trafficStatus === 'medium' ? 'from-yellow-500 to-yellow-600' :
            'from-red-500 to-red-600'
          } rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all`}>
            <div className="flex items-center justify-between mb-3">
              <Zap className="w-8 h-8 opacity-80" />
              <span className="text-2xl font-bold capitalize">{delivery?.trafficStatus || 'N/A'}</span>
            </div>
            <p className="text-white/90 font-semibold">Traffic Status</p>
            <p className="text-xs text-white/70 mt-1">Real-time data</p>
          </div>

          {/* Stops Completed */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
            <div className="flex items-center justify-between mb-3">
              <CheckCircle className="w-8 h-8 opacity-80" />
              <span className="text-3xl font-bold">{completedStops}/{totalStops}</span>
            </div>
            <p className="text-purple-100 font-semibold">Stops Completed</p>
            <p className="text-xs text-purple-200 mt-1">{progressPercentage.toFixed(0)}% complete</p>
          </div>
        </div>

        {/* Main Route Visualization */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Route Map (Left - Larger) */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-indigo-600" />
                Delivery Route Visualization
              </h3>
              
           {/* Google Maps Style Visualization */}
              <div className="bg-gray-100 rounded-xl mb-6 relative overflow-hidden shadow-inner" style={{ height: '450px' }}>
                {/* Map Background Pattern - looks like streets */}
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage: `
                    linear-gradient(rgba(200,200,200,0.3) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(200,200,200,0.3) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px'
                }}></div>

                {/* Map landmarks/areas */}
                <div className="absolute inset-0">
                  {/* Park area (green) */}
                  <div className="absolute top-10 left-10 w-32 h-32 bg-green-200/40 rounded-lg"></div>
                  {/* Water area (blue) */}
                  <div className="absolute bottom-20 right-20 w-40 h-24 bg-blue-200/40 rounded-full"></div>
                  {/* Building area (gray) */}
                  <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-gray-300/40 rounded"></div>
                </div>

                {/* Main Road - Light gray path */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
                  <path
                    d="M 60 380 Q 180 320 280 280 T 450 200 T 620 140 L 720 100"
                    stroke="#d1d5db"
                    strokeWidth="28"
                    fill="none"
                    strokeLinecap="round"
                  />
                  {/* Road center line (dashed yellow) */}
                  <path
                    d="M 60 380 Q 180 320 280 280 T 450 200 T 620 140 L 720 100"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="10 8"
                    opacity="0.6"
                  />
                </svg>

                {/* Active Route Line - Blue highlighted path */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 2 }}>
                  <defs>
                    <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 60 380 Q 180 320 280 280 T 450 200 T 620 140 L 720 100"
                    stroke="url(#routeGradient)"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    className="animate-pulse"
                  />
                  {/* Direction arrows along path */}
                  <polygon points="280,280 285,275 275,275" fill="#3b82f6" />
                  <polygon points="450,200 455,195 445,195" fill="#6366f1" />
                  <polygon points="620,140 625,135 615,135" fill="#8b5cf6" />
                </svg>

                {/* Delivery Stop Markers - Google Maps style pins */}
                {delivery?.deliveryRoute?.map((stop, index) => {
                  const positions = [
                    { left: '8%', top: '85%' },    // Warehouse
                    { left: '35%', top: '63%' },   // Sorting Center
                    { left: '62%', top: '38%' },   // Delivery Hub
                    { left: '88%', top: '22%' }    // Customer
                  ];

                  return (
                    <div
                      key={index}
                      className="absolute z-10"
                      style={{
                        left: positions[index]?.left,
                        top: positions[index]?.top,
                        transform: 'translate(-50%, -100%)'
                      }}
                    >
                      {/* Google Maps style pin */}
                      <div className="relative transform hover:scale-110 transition-all cursor-pointer">
                        {/* Pin shadow */}
                        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-8 h-2 bg-black/20 rounded-full blur-sm"></div>
                        
                        {/* Pin body */}
                        <div className={`relative w-10 h-12 rounded-t-full rounded-b-none ${
                          stop.status === 'completed' ? 'bg-green-500' :
                          stop.status === 'current' ? 'bg-blue-500 animate-bounce' :
                          'bg-gray-400'
                        } shadow-lg flex items-center justify-center`}
                          style={{
                            clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)'
                          }}
                        >
                          {stop.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-white mb-2" />
                          ) : stop.status === 'current' ? (
                            <Truck className="w-5 h-5 text-white mb-2 animate-pulse" />
                          ) : (
                            <MapPin className="w-5 h-5 text-white mb-2" />
                          )}
                        </div>

                        {/* Info popup on hover */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full mb-2 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                          <div className="bg-white rounded-lg shadow-xl px-4 py-3 whitespace-nowrap border border-gray-200">
                            <p className="text-sm font-bold text-gray-800">{stop.location}</p>
                            <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3" />
                              {stop.time}
                            </p>
                            {stop.status === 'completed' && (
                              <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-semibold mt-1">
                                <CheckCircle className="w-3 h-3" />
                                Completed
                              </span>
                            )}
                            {stop.status === 'current' && (
                              <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs font-semibold mt-1">
                                <Truck className="w-3 h-3" />
                                In Progress
                              </span>
                            )}
                          </div>
                          {/* Arrow pointing down to pin */}
                          <div className="w-3 h-3 bg-white border-r border-b border-gray-200 transform rotate-45 mx-auto -mt-1.5"></div>
                        </div>
                      </div>

                      {/* Stop number badge */}
                      {stop.status !== 'current' && (
                        <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          stop.status === 'completed' ? 'bg-green-600 text-white' : 'bg-gray-500 text-white'
                        } shadow-md z-10`}>
                          {stop.status === 'completed' ? '✓' : index + 1}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Map Controls (like Google Maps) */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
                  <button className="bg-white hover:bg-gray-50 p-2 rounded-lg shadow-md transition">
                    <span className="text-gray-600 font-bold text-xl">+</span>
                  </button>
                  <button className="bg-white hover:bg-gray-50 p-2 rounded-lg shadow-md transition">
                    <span className="text-gray-600 font-bold text-xl">−</span>
                  </button>
                </div>

                {/* Map legend */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-3 z-20">
                  <p className="text-xs font-bold text-gray-700 mb-2">Route Status</p>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-xs text-gray-600">Completed</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-gray-600">Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span className="text-xs text-gray-600">Pending</span>
                  </div>
                </div>

                {/* Current location pulse effect */}
                <div className="absolute" style={{ left: '62%', top: '38%', zIndex: 3 }}>
                  <div className="relative">
                    <div className="absolute w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-ping" style={{ transform: 'translate(-50%, -50%)' }}></div>
                    <div className="absolute w-16 h-16 bg-blue-300 rounded-full opacity-30 animate-ping animation-delay-150" style={{ transform: 'translate(-50%, -50%)' }}></div>
                  </div>
                </div>
              </div>
              {/* Route Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 border border-indigo-200">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="w-5 h-5 text-indigo-600" />
                    <p className="font-semibold text-gray-700">Optimized Distance</p>
                  </div>
                  <p className="text-2xl font-bold text-indigo-600">{delivery?.distance || 'N/A'}</p>
                  <p className="text-xs text-gray-600 mt-1">Original: {distanceValue + 2.1} km</p>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-5 h-5 text-green-600" />
                    <p className="font-semibold text-gray-700">Time Saved</p>
                  </div>
                  <p className="text-2xl font-bold text-green-600">12 mins</p>
                  <p className="text-xs text-gray-600 mt-1">Through AI optimization</p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Sequence (Right) */}
          <div className="space-y-6">
            {/* Current Status Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-white/80">Current Location</p>
                  <p className="font-bold text-lg">{delivery?.currentLocation || 'En Route'}</p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-lg rounded-lg p-3">
                <p className="text-sm text-white/80 mb-1">Next Stop</p>
                <p className="font-bold">{userData?.location || 'Customer Location'}</p>
                <p className="text-sm text-white/90 mt-2">ETA: {delivery?.predictedTime || 'N/A'}</p>
              </div>
            </div>

            {/* Delivery Stops List */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Delivery Sequence</h3>
              <div className="space-y-3">
                {delivery?.deliveryRoute?.map((stop, index) => (
                  <div key={index} className="relative">
                    <div className={`flex items-start gap-3 p-3 rounded-xl transition-all ${
                      stop.status === 'completed' ? 'bg-green-50 border border-green-200' :
                      stop.status === 'current' ? 'bg-blue-50 border-2 border-blue-400' :
                      'bg-gray-50 border border-gray-200'
                    }`}>
                      {/* Stop Number */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                        stop.status === 'completed' ? 'bg-green-500 text-white' :
                        stop.status === 'current' ? 'bg-blue-500 text-white animate-pulse' :
                        'bg-gray-300 text-gray-600'
                      }`}>
                        {stop.status === 'completed' ? '✓' : index + 1}
                      </div>

                      {/* Stop Details */}
                      <div className="flex-1 min-w-0">
                        <p className={`font-semibold text-sm mb-1 ${
                          stop.status === 'current' ? 'text-blue-800' : 'text-gray-800'
                        }`}>
                          {stop.location}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Clock className="w-3 h-3" />
                          <span>{stop.time}</span>
                        </div>
                      </div>

                      {/* Status Badge */}
                      <div>
                        {stop.status === 'completed' ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : stop.status === 'current' ? (
                          <div className="w-5 h-5 bg-blue-500 rounded-full animate-pulse"></div>
                        ) : (
                          <AlertCircle className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    </div>

                    {/* Connecting Line */}
                    {index < delivery.deliveryRoute.length - 1 && (
                      <div className={`w-0.5 h-4 ml-6 ${
                        stop.status === 'completed' ? 'bg-green-300' : 'bg-gray-300'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Traffic & Weather Info */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Real-Time Conditions</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🚦</span>
                    <span className="font-semibold text-gray-700">Traffic</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    delivery?.trafficStatus === 'low' ? 'bg-green-100 text-green-700' :
                    delivery?.trafficStatus === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {delivery?.trafficStatus?.toUpperCase() || 'N/A'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">☀️</span>
                    <span className="font-semibold text-gray-700">Weather</span>
                  </div>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">
                    {delivery?.weatherStatus?.toUpperCase() || 'CLEAR'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">⚡</span>
                    <span className="font-semibold text-gray-700">Delay</span>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-bold">
                    {delivery?.estimatedDelay || 0} mins
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white/20 backdrop-blur-lg rounded-xl">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-2">How Dynamic Route Optimization Works</h3>
              <p className="text-white/90 mb-4">
                Our AI system continuously monitors traffic patterns, delivery density, and customer availability 
                to optimize routes in real-time, reducing delivery time and improving efficiency.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4">
                  <p className="font-bold mb-1">🗺️ Live Traffic Data</p>
                  <p className="text-sm text-white/80">Routes adjust based on current traffic conditions</p>
                </div>
                <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4">
                  <p className="font-bold mb-1">📍 Delivery Clustering</p>
                  <p className="text-sm text-white/80">Groups nearby deliveries for efficiency</p>
                </div>
                <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4">
                  <p className="font-bold mb-1">⏰ Smart Scheduling</p>
                  <p className="text-sm text-white/80">Prioritizes time-sensitive deliveries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteOptimization;