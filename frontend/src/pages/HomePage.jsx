import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Brain, MapPin, TrendingUp, Clock, Shield } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI-Powered Predictions",
      description: "Machine learning predicts the best delivery time based on your habits, traffic, and weather"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Dynamic Route Optimization",
      description: "Real-time route adjustments based on traffic conditions and delivery density"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Smart Scheduling",
      description: "No more fixed time slots - AI suggests when you're most likely to be available"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Learning System",
      description: "Gets smarter over time by learning your delivery preferences and patterns"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "High Success Rate",
      description: "Reduce failed deliveries with intelligent time slot predictions"
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Real-Time Tracking",
      description: "Track your package every step of the way with live updates"
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Order Your Package",
      description: "Place your order and our AI starts analyzing the best delivery time"
    },
    {
      step: "2",
      title: "AI Prediction",
      description: "System predicts optimal delivery time based on your history, traffic, and weather"
    },
    {
      step: "3",
      title: "Confirm or Adjust",
      description: "Accept AI suggestion or choose your preferred time - see match percentage for each"
    },
    {
      step: "4",
      title: "Optimized Delivery",
      description: "Driver follows dynamically optimized route for fastest delivery"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Package className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold text-gray-800">SmartDeliver</span>
            </div>
            <button
              onClick={() => navigate('/login')}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-all transform hover:scale-105"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Delivery Tracking with
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600"> AI Predictions</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Say goodbye to fixed time slots. Our AI predicts the perfect delivery time based on your schedule, traffic patterns, and weather conditions.
          </p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/login')}
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started Free
            </button>
            <button
              className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg border-2 border-indigo-600 hover:bg-indigo-50 transition-all"
            >
              Watch Demo
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center transform hover:scale-105 transition-all">
            <p className="text-4xl font-bold text-indigo-600 mb-2">95%</p>
            <p className="text-gray-600">Prediction Accuracy</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center transform hover:scale-105 transition-all">
            <p className="text-4xl font-bold text-green-600 mb-2">40%</p>
            <p className="text-gray-600">Faster Deliveries</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center transform hover:scale-105 transition-all">
            <p className="text-4xl font-bold text-purple-600 mb-2">85%</p>
            <p className="text-gray-600">Customer Satisfaction</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Simple, smart, and efficient delivery scheduling</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 h-full">
                  <div className="w-12 h-12 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-indigo-300"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need for intelligent delivery management</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <div className="text-indigo-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Experience Smarter Deliveries?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Join thousands of happy customers using AI-powered delivery scheduling
          </p>
          <button
            onClick={() => navigate('/login')}
            className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
          >
            Start Free Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-6 h-6" />
                <span className="text-xl font-bold">SmartDeliver</span>
              </div>
              <p className="text-gray-400">AI-powered delivery tracking and scheduling platform</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Features</li>
                <li>Pricing</li>
                <li>How it Works</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>About Us</li>
                <li>Careers</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 SmartDeliver. All rights reserved. Built with ❤️ for better deliveries.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;