import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './Context/Context';
import UserLayout from './components/Layout';
import AdminLayout from './components/AdminLayout';
import Home from './pages/Home';
import AdminLogin from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import SlotManagement from './pages/Slot';
import UserParking from './pages/UserParking';
import AdminSessions from './pages/AdminSessions';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="/parking" element={<UserParking/>} />
          </Route>

          {/* Admin Login (No Layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path ="slots" element ={<SlotManagement/>}/>
            <Route path ="sessions" element ={<AdminSessions/>}/>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
