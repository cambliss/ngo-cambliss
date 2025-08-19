import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { NGODashboard } from './pages/NGODashboard';
import { DonorDashboard } from './pages/DonorDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { HotelDashboard } from './pages/HotelDashboard';
import { ProjectsPage } from './pages/ProjectsPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { EventsPage } from './pages/EventsPage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailsPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/ngo-dashboard" element={<NGODashboard />} />
            <Route path="/donor-dashboard" element={<DonorDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/hotel-dashboard" element={<HotelDashboard />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;