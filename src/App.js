import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ForgotPasswordLink from "./pages/auth/ForgotPasswordLink";
import PasswordUpdated from "./pages/auth/PasswordUpdated";
import ResetPassword from "./pages/auth/ResetPassword";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import LoginReport from "./pages/LoginReport";
import BookingReport from "./pages/BookingReport";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/forgot-password-link" element={<ForgotPasswordLink />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/password-updated" element={<PasswordUpdated />} />

        {/* Dashboard + Sidebar Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
        
        </Route>
        <Route path="/loginreport" element={<LoginReport />} />
        <Route path="/bookingreport" element={<BookingReport />} />
      </Routes>
    </Router>
  );
}

export default App;
