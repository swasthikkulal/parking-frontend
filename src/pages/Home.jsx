import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Car, MapPin, Clock, Shield, ChevronRight, Users,
  TrendingUp, Search, Navigation, Smartphone, CreditCard,
  BarChart3, CheckCircle, ArrowRight, Phone, Mail, 
  Linkedin, Twitter, ExternalLink
} from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    users: 0,
    parkings: 0,
    locations: 0,
    uptime: 0
  });

  // Smooth counter animation
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        users: prev.users < 45000 ? prev.users + 900 : 45000,
        parkings: prev.parkings < 850000 ? prev.parkings + 17000 : 850000,
        locations: prev.locations < 420 ? prev.locations + 8 : 420,
        uptime: prev.uptime < 99.9 ? prev.uptime + 0.2 : 99.9
      }));
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <HeroSection navigate={navigate} />

      {/* STATS SECTION */}
      <StatsSection stats={stats} />

      {/* FEATURES SECTION */}
      <FeaturesSection />

      {/* HOW IT WORKS */}
      <HowItWorksSection navigate={navigate} />

      {/* TECHNOLOGY */}
      <TechnologySection />

      {/* CTA SECTION */}
      <CTASection navigate={navigate} />

      {/* FOOTER */}
    </div>
  );
};

// ==================== HERO SECTION ====================
const HeroSection = ({ navigate }) => (
  <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
    <div className="container mx-auto px-6 lg:px-12 py-32">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-full mb-8"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            Real-time parking intelligence
          </motion.div>

          <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Intelligent Parking
            <br />
            <span className="text-slate-600">Management System</span>
          </h1>

          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
            Enterprise-grade parking solution with real-time monitoring, 
            automated billing, and advanced analytics. Streamline operations 
            and enhance user experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/parking')}
              className="px-8 py-4 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 group"
            >
              Book Parking
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center gap-8">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600 font-medium">ISO 27001 Certified</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-600 font-medium">99.9% Uptime SLA</span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
            {/* Dashboard Header */}
            <div className="bg-slate-900 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              </div>
              <div className="text-slate-400 text-sm font-medium">Dashboard Overview</div>
            </div>

            {/* Dashboard Image */}
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
              alt="Dashboard Preview"
              className="w-full h-[500px] object-cover"
            />

            {/* Floating Stats Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute top-24 -left-6 bg-white rounded-xl shadow-xl p-4 border border-slate-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">98%</p>
                  <p className="text-xs text-slate-500">Occupancy Rate</p>
                </div>
              </div>
            </motion.div>

            {/* Floating Active Users Card */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute bottom-24 -right-6 bg-white rounded-xl shadow-xl p-4 border border-slate-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">2,847</p>
                  <p className="text-xs text-slate-500">Active Users</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// ==================== STATS SECTION ====================
const StatsSection = ({ stats }) => (
  <section className="py-20 bg-slate-900">
    <div className="container mx-auto px-6 lg:px-12">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-16">
        {[
          { label: 'Active Users', value: stats.users.toLocaleString(), suffix: '+' },
          { label: 'Total Bookings', value: (stats.parkings / 1000).toFixed(0) + 'K', suffix: '+' },
          { label: 'Locations', value: stats.locations, suffix: '+' },
          { label: 'System Uptime', value: stats.uptime.toFixed(1), suffix: '%' }
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
              {stat.value}{stat.suffix}
            </p>
            <p className="text-slate-400 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ==================== FEATURES SECTION ====================
const FeaturesSection = () => {
  const features = [
    {
      icon: Search,
      title: 'Real-Time Availability',
      description: 'Live parking slot monitoring with instant updates and predictive availability forecasting.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80'
    },
    {
      icon: Navigation,
      title: 'Smart Navigation',
      description: 'Integrated GPS navigation with optimal route calculation and turn-by-turn directions.',
      image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80'
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Comprehensive reporting dashboard with usage patterns, revenue tracking, and insights.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80'
    },
    {
      icon: CreditCard,
      title: 'Automated Billing',
      description: 'Seamless payment processing with multiple payment gateways and automated invoicing.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Enterprise Features
          </h2>
          <p className="text-xl text-slate-600">
            Comprehensive parking management solution designed for scalability and efficiency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-slate-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== HOW IT WORKS ====================
const HowItWorksSection = ({ navigate }) => {
  const steps = [
    {
      number: '01',
      title: 'Select & Reserve',
      description: 'Choose your preferred slot and complete instant reservation with confirmation.',
      icon: CheckCircle
    },
    {
      number: '02',
      title: 'Navigate & Park',
      description: 'Follow guided navigation to your reserved spot with QR code access.',
      icon: Navigation
    },
    {
      number: '03',
      title: 'Automated Payment',
      description: 'System automatically calculates charges and processes payment on exit.',
      icon: CreditCard
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-600">
            Simple, efficient workflow designed for optimal user experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 h-full border border-slate-200 hover:shadow-lg transition-shadow">
                <div className="text-6xl font-bold text-slate-200 mb-4">{step.number}</div>
                <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6">
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-slate-200"></div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/parking')}
            className="px-8 py-4 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 transition-colors inline-flex items-center gap-2"
          >
            Get Started
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

// ==================== TECHNOLOGY ====================
const TechnologySection = () => {
  const capabilities = [
    { icon: Clock, title: '24/7 Operations', description: 'Round-the-clock system availability and monitoring' },
    { icon: Shield, title: 'Enterprise Security', description: 'Bank-grade encryption and data protection' },
    { icon: Smartphone, title: 'Multi-Platform', description: 'Web, iOS, and Android applications' },
    { icon: BarChart3, title: 'Real-Time Analytics', description: 'Live dashboard with actionable insights' },
    { icon: Users, title: 'Multi-Tenant', description: 'Support for multiple organizations and facilities' },
    { icon: CreditCard, title: 'Payment Gateway', description: 'Integrated with major payment processors' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Technology Stack
          </h2>
          <p className="text-xl text-slate-600">
            Built with modern technologies for reliability, scalability, and performance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((capability, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-slate-900 transition-colors"
            >
              <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
                <capability.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{capability.title}</h3>
              <p className="text-slate-600 text-sm">{capability.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==================== CTA SECTION ====================
const CTASection = ({ navigate }) => (
  <section className="py-24 bg-slate-900">
    <div className="container mx-auto px-6 lg:px-12">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Parking Operations?
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Join leading organizations using SmartPark for efficient parking management.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/parking')}
              className="px-8 py-4 bg-white text-slate-900 font-medium rounded-lg hover:bg-slate-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Start Booking
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors inline-flex items-center justify-center gap-2"
            >
              Contact Sales
              <Phone className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HomePage;
