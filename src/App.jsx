// File Path: my-website/src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import AuthModal from "./components/AuthModal.jsx";
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminRoute from './components/AdminRoute.jsx';

import HomePage from "./pages/HomePage.jsx";
import PlacesPage from "./pages/PlacesPage.jsx";
import FoodPage from "./pages/FoodPage.jsx";
import FoodDetailsPage from "./pages/FoodDetailsPage.jsx";
import RidesPage from "./pages/RidesPage.jsx";
import HotelsPage from "./pages/HotelsPage.jsx";
import TicketsPage from "./pages/TicketsPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import TripWizardPage from "./pages/TripWizardPage.jsx";
import ProfilePage from './pages/ProfilePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import NotFoundPage from "./pages/NotFoundPage.jsx";
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import ResetPasswordPage from './pages/ResetPasswordPage.jsx';
import UserListPage from "./pages/UserListPage.jsx";

function App() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen bg-gray-50">
          {/* Header */}
          <Header onLoginClick={() => setIsAuthModalOpen(true)} />

          {/* Main Content */}
          <main className="flex-grow container mx-auto px-4 py-6">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/places" element={<PlacesPage />} />
              <Route path="/food" element={<FoodPage />} />
              <Route path="/food/:id" element={<FoodDetailsPage />} />
              <Route path="/rides" element={<RidesPage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              <Route path="/tickets" element={<TicketsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/tripwizard" element={<TripWizardPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

              {/* Protected Routes (Logged-in users only) */}
              <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Route>

              {/* Admin Routes (Admins only) */}
              <Route element={<AdminRoute />}>
                <Route path="/admin/users" element={<UserListPage />} />
              </Route>

              {/* Catch-All Route */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>

          {/* Footer */}
          <Footer />

          {/* Auth Modal */}
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
