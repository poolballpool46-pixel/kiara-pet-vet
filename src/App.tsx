/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Home from "./pages/Home";
import PetList from "./pages/PetList";
import PetDetail from "./pages/PetDetail";
import Booking from "./pages/Booking";
import History from "./pages/History";
import MedicalHistory from "./pages/MedicalHistory";
import BookingSuccess from "./pages/BookingSuccess";
import Notifications from "./pages/Notifications";
import Profile from "./pages/Profile";
import Onboarding from "./pages/Onboarding";
import AddPet from "./pages/AddPet";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Settings from "./pages/Settings";
import HelpCenter from "./pages/HelpCenter";
import ClinicList from "./pages/ClinicList";
import DoctorList from "./pages/DoctorList";
import ArticleList from "./pages/ArticleList";
import ArticleDetail from "./pages/ArticleDetail";
import EditProfile from "./pages/EditProfile";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <div key={location.pathname}>
        <Routes location={location}>
        <Route path="/" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/pets" element={<PetList />} />
        <Route path="/pets/add" element={<AddPet />} />
        <Route path="/pets/:id" element={<PetDetail />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking/success" element={<BookingSuccess />} />
        <Route path="/history" element={<History />} />
        <Route path="/medical" element={<MedicalHistory />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/clinics" element={<ClinicList />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
      </Routes>
    </div>
  </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-brand-bg selection:bg-brand-primary/30">
        <AnimatedRoutes />
      </div>
    </Router>
  );
}
