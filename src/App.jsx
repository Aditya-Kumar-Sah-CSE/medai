import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ActiveSOS from './pages/ActiveSOS';
import MedicalBot from './pages/MedicalBot';
import Dashboard from './pages/Dashboard';
import EmergencyStatus from './pages/EmergencyStatus';
import Onboarding from './pages/Onboarding';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 text-gray-900 font-sans mx-auto max-w-md shadow-2xl overflow-hidden min-h-screen relative">
                {/* Container constrained to mobile max-width for desktop viewing comfort */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/onboarding" element={<Onboarding />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/sos-active" element={<ActiveSOS />} />
                    <Route path="/medical-bot" element={<MedicalBot />} />
                    <Route path="/status" element={<EmergencyStatus />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
