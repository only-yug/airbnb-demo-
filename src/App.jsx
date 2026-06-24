import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Listings from './pages/Listings';
import ListingDetails from './pages/ListingDetails';
import NewListing from './pages/NewListing';
import EditListing from './pages/EditListing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Bookings from './pages/Bookings';
import ConfirmBooking from './pages/ConfirmBooking';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <ToastProvider>
          <AppContent />
        </ToastProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const { theme } = useTheme();

  return (
    <BrowserRouter>
      <div className={`min-h-screen transition-colors duration-500 ${theme === 'dark' ? 'bg-mesh-dark text-white' : 'bg-mesh-light text-gray-900'}`}>
        <Navbar />
        <div className="pt-24 pb-12 transition-all duration-500">
          <Routes>
            <Route path="/" element={<Navigate to="/listings" />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/listings/new" element={<NewListing />} />
            <Route path="/listings/:id" element={<ListingDetails />} />
            <Route path="/listings/:id/edit" element={<EditListing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/listings/:id/book" element={<ConfirmBooking />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
