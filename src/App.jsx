import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { FoodProvider } from './context/FoodContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import DonorDashboard from './pages/DonorDashboard';
import OrgDashboard from './pages/OrgDashboard';
import AddMember from './pages/AddMember';
import ViewMembers from './pages/ViewMembers';
import MemberDetails from './pages/MemberDetails';
import DeveloperTeam from './pages/DeveloperTeam';
import Login from './pages/Login';

export default function App() {
  return (
    <FoodProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donor" element={<DonorDashboard />} />
        <Route path="/organization" element={<OrgDashboard />} />
        <Route path="/team-management" element={<ViewMembers />} />
        <Route path="/add-member" element={<AddMember />} />
        <Route path="/members/:id" element={<MemberDetails />} />
        <Route path="/developer-team" element={<DeveloperTeam />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </FoodProvider>
  );
}
