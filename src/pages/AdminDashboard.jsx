import { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Car, Activity, DollarSign, TrendingUp, Users, Clock, 
  Zap, AlertTriangle, CheckCircle, RefreshCw, Search, MapPin, Eye, XCircle, 
  BarChart3, Circle, Shield, Layers, CreditCard, ArrowUp
} from 'lucide-react';
import AuthContext from '../Context/Context';
import toast from 'react-hot-toast';
import { format, differenceInMinutes } from 'date-fns';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart
} from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const AdminDashboard = () => {
  const {
    getDashboardStats, getSlotAnalytics, getSessionAnalytics, getActiveSessions,
    getAllSessionsDetailed, getPaymentAnalytics, forceCompleteSession,
    updatePaymentStatus, getSessionsByVehicle
  } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [slotAnalytics, setSlotAnalytics] = useState({});
  const [sessionAnalytics, setSessionAnalytics] = useState({});
  const [activeSessions, setActiveSessions] = useState([]);
  const [recentSessions, setRecentSessions] = useState([]);
  const [paymentData, setPaymentData] = useState({});
  const [selectedSession, setSelectedSession] = useState(null);
  const [searchVehicle, setSearchVehicle] = useState('');
  const [vehicleSessions, setVehicleSessions] = useState([]);

  useEffect(() => {
    loadDashboardData();
    const interval = setInterval(loadDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, analyticsRes, sessionRes, activeRes, recentRes, paymentRes] = await Promise.all([
        getDashboardStats(),
        getSlotAnalytics(),
        getSessionAnalytics(),
        getActiveSessions(),
        getAllSessionsDetailed({ limit: 20 }),
        getPaymentAnalytics()
      ]);

      if (statsRes?.success) setStats(statsRes.data?.stats || statsRes.data || {});
      if (analyticsRes?.success) setSlotAnalytics(analyticsRes.data?.analytics || analyticsRes.data || {});
      if (sessionRes?.success) setSessionAnalytics(sessionRes.data?.analytics || sessionRes.data || {});
      if (activeRes?.success) setActiveSessions(activeRes.data?.sessions || []);
      if (recentRes?.success) setRecentSessions(recentRes.data?.sessions || []);
      if (paymentRes?.success) setPaymentData(paymentRes.data?.analytics || paymentRes.data || {});
    } catch (error) {
      console.error('Dashboard Error:', error);
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleForceComplete = async (sessionId) => {
    if (!window.confirm('Force complete this session?')) return;
    const result = await forceCompleteSession(sessionId, 'Admin override', 'cash');
    if (result?.success) loadDashboardData();
  };

  const handleVehicleSearch = async () => {
    if (!searchVehicle.trim()) return;
    const result = await getSessionsByVehicle(searchVehicle);
    if (result?.success) {
      setVehicleSessions(result.data?.sessions || []);
      toast.success(`Found ${result.data?.sessions?.length || 0} sessions`);
    }
  };

  if (loading && !stats.totalSlots) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <DashboardHeader activeTab={activeTab} setActiveTab={setActiveTab} onRefresh={loadDashboardData} loading={loading} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <OverviewTab
              stats={stats}
              sessionAnalytics={sessionAnalytics}
              activeSessions={activeSessions}
              paymentData={paymentData}
              slotAnalytics={slotAnalytics}
            />
          )}
          {activeTab === 'slots' && <SlotsTab slotAnalytics={slotAnalytics} stats={stats} />}
          {activeTab === 'sessions' && (
            <SessionsTab
              sessions={recentSessions}
              sessionAnalytics={sessionAnalytics}
              onForceComplete={handleForceComplete}
              onViewDetails={setSelectedSession}
              searchVehicle={searchVehicle}
              setSearchVehicle={setSearchVehicle}
              onVehicleSearch={handleVehicleSearch}
              vehicleSessions={vehicleSessions}
            />
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {selectedSession && (
          <SessionDetailsModal session={selectedSession} onClose={() => setSelectedSession(null)} onForceComplete={handleForceComplete} />
        )}
      </AnimatePresence>
    </div>
  );
};

// ==================== HEADER ====================
const DashboardHeader = ({ activeTab, setActiveTab, onRefresh, loading }) => (
  <header className="bg-white border-b-2 border-gray-200 shadow-lg sticky top-0 z-30 backdrop-blur-xl bg-white/90">
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 0.8 }}
            className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg"
          >
            <LayoutDashboard className="w-7 h-7 text-white" />
          </motion.div>
          <div>
            <h1 className="text-3xl font-black text-gray-900">Admin Dashboard</h1>
            <p className="text-sm text-gray-600 font-semibold">SmartPark Management</p>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, rotate: 180 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          disabled={loading}
          className="p-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
        >
          <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      <div className="flex gap-2">
        {[
          { id: 'overview', label: 'Overview', icon: LayoutDashboard },
          { id: 'slots', label: 'Slot Analytics', icon: Car },
          { id: 'sessions', label: 'Sessions', icon: Activity },
        ].map(tab => (
          <motion.button
            key={tab.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 rounded-xl font-bold flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </motion.button>
        ))}
      </div>
    </div>
  </header>
);

// ==================== OVERVIEW TAB ====================
const OverviewTab = ({ stats, sessionAnalytics, activeSessions, paymentData, slotAnalytics }) => {
  // Mock data for graphs if backend doesn't provide
  const revenueData = paymentData.revenueByDay || [
    { date: 'Mon', revenue: 3500 },
    { date: 'Tue', revenue: 4200 },
    { date: 'Wed', revenue: 3800 },
    { date: 'Thu', revenue: 5100 },
    { date: 'Fri', revenue: 6200 },
    { date: 'Sat', revenue: 7800 },
    { date: 'Sun', revenue: 4500 }
  ];

  const sessionsByDay = sessionAnalytics.sessionsByDay || [
    { date: 'Mon', count: 45 },
    { date: 'Tue', count: 52 },
    { date: 'Wed', count: 48 },
    { date: 'Thu', count: 61 },
    { date: 'Fri', count: 75 },
    { date: 'Sat', count: 89 },
    { date: 'Sun', count: 55 }
  ];

  const peakHours = sessionAnalytics.peakHours || [
    { hour: '08:00', count: 15 },
    { hour: '10:00', count: 28 },
    { hour: '12:00', count: 45 },
    { hour: '14:00', count: 38 },
    { hour: '16:00', count: 42 },
    { hour: '18:00', count: 52 },
    { hour: '20:00', count: 35 }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Top Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <MetricCard title="Total Slots" value={stats.totalSlots || 0} icon={Layers} gradient="from-blue-500 to-cyan-500" />
        <MetricCard title="Available" value={stats.availableSlots || 0} icon={CheckCircle} gradient="from-emerald-500 to-green-500" pulse />
        <MetricCard title="Active" value={activeSessions.length} icon={Activity} gradient="from-orange-500 to-red-500" />
        <MetricCard title="Revenue" value={`₹${paymentData.todayRevenue || 0}`} icon={DollarSign} gradient="from-purple-500 to-pink-500" />
      </div>

      {/* CHARTS ROW 1 */}
      <div className="grid grid-cols-2 gap-6">
        {/* Occupancy Pie Chart */}
        <ChartCard title="Slot Occupancy Distribution" icon={Car}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Occupied', value: stats.occupiedSlots || (stats.totalSlots - stats.availableSlots) || 55 },
                  { name: 'Available', value: stats.availableSlots || 45 }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                <Cell fill="#ef4444" />
                <Cell fill="#10b981" />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Slot Types Bar Chart */}
        <ChartCard title="Slot Type Distribution" icon={Layers}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={Object.entries(slotAnalytics.byType || { Normal: 70, EV: 15, Emergency: 10, Disabled: 5 }).map(([name, value]) => ({ name, value }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* CHARTS ROW 2 */}
      <div className="grid grid-cols-2 gap-6">
        {/* Revenue Trend Area Chart */}
        <ChartCard title="7-Day Revenue Trend" icon={TrendingUp}>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Sessions Line Chart */}
        <ChartCard title="Weekly Sessions Trend" icon={Activity}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={sessionsByDay}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Legend />
              <Line type="monotone" dataKey="count" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* CHARTS ROW 3 */}
      <div className="grid grid-cols-2 gap-6">
        {/* Peak Hours Bar Chart */}
        <ChartCard title="Peak Hours Analysis" icon={Clock}>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={peakHours}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="hour" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              <Bar dataKey="count" fill="#f59e0b" radius={[8, 8, 0, 0]}>
                {peakHours.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Payment Methods Pie */}
        <ChartCard title="Payment Methods" icon={CreditCard}>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Online', value: paymentData.onlineCount || 60 },
                  { name: 'Cash', value: paymentData.cashCount || 40 }
                ]}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                <Cell fill="#3b82f6" />
                <Cell fill="#10b981" />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Active Sessions */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
        <div className="flex justify-between mb-6">
          <h3 className="text-2xl font-black text-gray-900 flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            Live Active Sessions
          </h3>
          <div className="flex items-center gap-2 text-emerald-600">
            <Circle className="w-3 h-3 fill-current animate-pulse" />
            <span className="text-sm font-bold">{activeSessions.length} Active</span>
          </div>
        </div>

        {activeSessions.length === 0 ? (
          <div className="text-center py-12">
            <Activity className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 font-bold">No active sessions</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4">
            {activeSessions.slice(0, 9).map((session) => (
              <ActiveSessionCard key={session._id} session={session} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

// ==================== SLOTS TAB ====================
const SlotsTab = ({ slotAnalytics, stats }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    className="space-y-6"
  >
    <div className="grid grid-cols-5 gap-6">
      <SlotTypeCard title="Normal" count={slotAnalytics.byType?.Normal || 0} icon={Car} gradient="from-gray-600 to-gray-700" />
      <SlotTypeCard title="EV" count={slotAnalytics.byType?.EV || 0} icon={Zap} gradient="from-yellow-500 to-orange-500" />
      <SlotTypeCard title="Emergency" count={slotAnalytics.byType?.Emergency || 0} icon={AlertTriangle} gradient="from-red-500 to-rose-500" />
      <SlotTypeCard title="Disabled" count={slotAnalytics.byType?.Disabled || 0} icon={Shield} gradient="from-blue-500 to-indigo-500" />
      <SlotTypeCard title="Available" count={stats.availableSlots || 0} icon={CheckCircle} gradient="from-emerald-500 to-green-500" />
    </div>

    {/* Section-wise Bar Chart */}
    <ChartCard title="Section-wise Distribution" icon={MapPin}>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={slotAnalytics.bySection || []}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="name" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
          <Legend />
          <Bar dataKey="total" fill="#3b82f6" name="Total" radius={[4, 4, 0, 0]} />
          <Bar dataKey="available" fill="#10b981" name="Available" radius={[4, 4, 0, 0]} />
          <Bar dataKey="occupied" fill="#ef4444" name="Occupied" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>

    {/* Section Cards */}
    <div className="grid grid-cols-2 gap-4">
      {(slotAnalytics.bySection || []).map((section, idx) => (
        <SectionCard key={idx} section={section} />
      ))}
    </div>
  </motion.div>
);

// ==================== SESSIONS TAB ====================
const SessionsTab = ({ sessions, sessionAnalytics, onForceComplete, onViewDetails, searchVehicle, setSearchVehicle, onVehicleSearch, vehicleSessions }) => {
  const [statusFilter, setStatusFilter] = useState('all');
  const filteredSessions = statusFilter === 'all' ? sessions : sessions.filter(s => s.status === statusFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Search & Filter */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
        <div className="flex gap-4">
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              placeholder="Search by vehicle..."
              value={searchVehicle}
              onChange={(e) => setSearchVehicle(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && onVehicleSearch()}
              className="flex-1 px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl font-semibold focus:ring-2 focus:ring-blue-500"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onVehicleSearch}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold"
            >
              <Search className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex gap-2">
            {['all', 'active', 'completed', 'cancelled'].map(status => (
              <motion.button
                key={status}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-xl font-bold ${statusFilter === status ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'}`}
              >
                {status.toUpperCase()}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Vehicle History */}
      {vehicleSessions.length > 0 && (
        <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-emerald-200">
          <h3 className="text-xl font-black mb-4">Vehicle History: {searchVehicle}</h3>
          <div className="space-y-2">
            {vehicleSessions.map(session => (
              <div key={session._id} className="p-4 bg-gray-50 rounded-xl flex justify-between">
                <div>
                  <p className="font-bold">{session.tokenId}</p>
                  <p className="text-sm text-gray-600">Slot: {session.slotId?.slotNumber}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(session.status)}`}>
                  {session.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sessions Table */}
      <div className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Token</th>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Vehicle</th>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Slot</th>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Duration</th>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Status</th>
              <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y-2 divide-gray-100">
            {filteredSessions.map((session) => (
              <SessionRow
                key={session._id}
                session={session}
                onView={() => onViewDetails(session)}
                onForceComplete={() => onForceComplete(session._id)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

// ==================== HELPER COMPONENTS ====================
const MetricCard = ({ title, value, icon: Icon, gradient, pulse }) => (
  <motion.div whileHover={{ y: -4, scale: 1.02 }} className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
    <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center shadow-lg mb-4 ${pulse ? 'animate-pulse' : ''}`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <p className="text-sm font-bold text-gray-600 mb-2">{title}</p>
    <p className="text-4xl font-black text-gray-900">{value}</p>
  </motion.div>
);

const ChartCard = ({ title, icon: Icon, children }) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
    <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center gap-2">
      <Icon className="w-6 h-6 text-blue-600" />
      {title}
    </h3>
    {children}
  </div>
);

const ActiveSessionCard = ({ session }) => {
  const elapsed = differenceInMinutes(new Date(), new Date(session.entryTime));
  const remaining = Math.max(0, session.allottedDuration - elapsed);
  const isOvertime = remaining === 0;

  return (
    <motion.div whileHover={{ scale: 1.02 }} className={`rounded-xl p-4 border-2 ${isOvertime ? 'bg-red-50 border-red-300' : 'bg-blue-50 border-blue-300'}`}>
      <div className="flex justify-between mb-3">
        <span className={`text-xs font-bold uppercase ${isOvertime ? 'text-red-600' : 'text-blue-600'}`}>{isOvertime ? 'Overtime' : 'Active'}</span>
        <Circle className={`w-2 h-2 fill-current animate-pulse ${isOvertime ? 'text-red-500' : 'text-emerald-500'}`} />
      </div>
      <p className="text-xl font-black mb-2">{session.vehicleNumber}</p>
      <p className="text-sm font-bold text-gray-700 mb-1">Slot: {session.slotId?.slotNumber}</p>
      <p className="text-xs text-gray-600 mb-3">{format(new Date(session.entryTime), 'hh:mm a')}</p>
      <div className="flex justify-between pt-3 border-t-2 border-gray-200">
        <span className={`text-xs font-bold ${isOvertime ? 'text-red-600' : 'text-gray-600'}`}>{isOvertime ? `+${Math.abs(remaining)}m` : `${remaining}m left`}</span>
        <span className="text-emerald-700 font-black">₹{session.totalAmount}</span>
      </div>
    </motion.div>
  );
};

const SlotTypeCard = ({ title, count, icon: Icon, gradient }) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
    <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-4`}>
      <Icon className="w-6 h-6 text-white" />
    </div>
    <p className="text-sm font-bold text-gray-600 mb-2">{title}</p>
    <p className="text-3xl font-black">{count}</p>
  </motion.div>
);

const SectionCard = ({ section }) => (
  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border-2 border-blue-200">
    <div className="flex justify-between mb-4">
      <h4 className="text-xl font-black">Section {section.name}</h4>
      <MapPin className="w-5 h-5 text-blue-600" />
    </div>
    <div className="grid grid-cols-3 gap-3">
      <div className="text-center">
        <p className="text-2xl font-black">{section.total}</p>
        <p className="text-xs font-semibold text-gray-600">Total</p>
      </div>
      <div className="text-center">
        <p className="text-2xl font-black text-emerald-600">{section.available}</p>
        <p className="text-xs font-semibold text-gray-600">Available</p>
      </div>
      <div className="text-center">
        <p className="text-2xl font-black text-orange-600">{section.occupied}</p>
        <p className="text-xs font-semibold text-gray-600">Occupied</p>
      </div>
    </div>
  </div>
);

const SessionRow = ({ session, onView, onForceComplete }) => (
  <tr className="hover:bg-blue-50">
    <td className="px-6 py-4 text-sm font-mono font-black">{session.tokenId}</td>
    <td className="px-6 py-4 text-sm font-black">{session.vehicleNumber}</td>
    <td className="px-6 py-4 text-sm font-bold">{session.slotId?.slotNumber}</td>
    <td className="px-6 py-4 text-sm font-bold">{session.allottedDuration}m</td>
    <td className="px-6 py-4 text-sm font-black text-emerald-600">₹{session.totalAmount}</td>
    <td className="px-6 py-4">
      <span className={`px-3 py-1 rounded-full text-xs font-black ${getStatusColor(session.status)}`}>{session.status.toUpperCase()}</span>
    </td>
    <td className="px-6 py-4">
      <div className="flex gap-2">
        <motion.button whileHover={{ scale: 1.1 }} onClick={onView} className="p-2 bg-blue-100 text-blue-600 rounded-lg">
          <Eye className="w-4 h-4" />
        </motion.button>
        {session.status === 'active' && (
          <motion.button whileHover={{ scale: 1.1 }} onClick={onForceComplete} className="p-2 bg-red-100 text-red-600 rounded-lg">
            <XCircle className="w-4 h-4" />
          </motion.button>
        )}
      </div>
    </td>
  </tr>
);

const PaymentRow = ({ session }) => (
  <div className="flex justify-between p-4 bg-gray-50 rounded-xl border-2 border-gray-200">
    <div>
      <p className="font-black">{session.vehicleNumber}</p>
      <p className="text-sm text-gray-600">{session.tokenId}</p>
    </div>
    <div className="text-right">
      <p className="text-lg font-black text-emerald-600">₹{session.totalAmount}</p>
      <span className="text-xs font-bold text-gray-600">{session.paymentMethod?.toUpperCase()}</span>
    </div>
  </div>
);

const SessionDetailsModal = ({ session, onClose, onForceComplete }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
  >
    <motion.div
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      onClick={(e) => e.stopPropagation()}
      className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-8"
    >
      <div className="flex justify-between mb-6">
        <h2 className="text-3xl font-black">Session Details</h2>
        <button onClick={onClose} className="p-2 bg-gray-100 rounded-xl">
          <XCircle className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-4">
        <DetailItem label="Token" value={session.tokenId} />
        <DetailItem label="Vehicle" value={session.vehicleNumber} />
        <DetailItem label="Slot" value={session.slotId?.slotNumber} />
        <DetailItem label="User" value={session.userName} />
        <DetailItem label="Entry" value={format(new Date(session.entryTime), 'PPpp')} />
        <DetailItem label="Duration" value={`${session.allottedDuration} min`} />
        <DetailItem label="Amount" value={`₹${session.totalAmount}`} />
        <DetailItem label="Status" value={session.status.toUpperCase()} />
      </div>

      {session.status === 'active' && (
        <div className="mt-6 flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => onForceComplete(session._id)}
            className="flex-1 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl font-bold"
          >
            Force Complete
          </motion.button>
          <motion.button whileHover={{ scale: 1.02 }} onClick={onClose} className="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold">
            Close
          </motion.button>
        </div>
      )}
    </motion.div>
  </motion.div>
);

const DetailItem = ({ label, value }) => (
  <div className="flex justify-between p-4 bg-gray-50 rounded-xl border-2 border-gray-200">
    <span className="font-bold text-gray-600">{label}</span>
    <span className="font-black text-gray-900">{value}</span>
  </div>
);

const getStatusColor = (status) => {
  switch (status) {
    case 'active': return 'bg-blue-100 text-blue-700';
    case 'completed': return 'bg-emerald-100 text-emerald-700';
    case 'cancelled': return 'bg-red-100 text-red-700';
    default: return 'bg-gray-100 text-gray-700';
  }
};

const LoadingScreen = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center">
    <div className="text-center">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-20 h-20 mx-auto mb-6">
        <div className="w-20 h-20 border-4 border-blue-200 border-t-blue-600 rounded-full"></div>
      </motion.div>
      <p className="text-2xl font-black">Loading Dashboard...</p>
    </div>
  </div>
);

export default AdminDashboard;
