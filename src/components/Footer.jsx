import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">Smart Parking</h3>
            <p className="text-gray-400 text-sm">
              Modern parking management system with real-time slot tracking, EV charging support, and automated billing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/parking" className="text-gray-400 hover:text-white transition">
                  Book Parking
                </Link>
              </li>
              <li>
                <Link to="/my-sessions" className="text-gray-400 hover:text-white transition">
                  My Sessions
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>✓ Real-time Slot Tracking</li>
              <li>✓ EV Charging Stations</li>
              <li>✓ Digital Token System</li>
              <li>✓ Automated Billing</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>📧 support@smartparking.com</li>
              <li>📞 +91 98765 43210</li>
              <li>📍 Bangalore, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>&copy; 2025 Smart Parking System. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
