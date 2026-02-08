import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Activity, ToggleLeft, ToggleRight } from 'lucide-react';
import SOSButton from '../components/SOSButton';

const Dashboard = () => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);
    const [autoSosEnabled, setAutoSosEnabled] = useState(false);

    useEffect(() => {
        const savedProfile = localStorage.getItem('medicalProfile');
        if (savedProfile) {
            setProfile(JSON.parse(savedProfile));
        }
    }, []);

    const handleSOS = () => {
        if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        navigate('/sos-active');
    };

    const toggleAutoSos = () => {
        setAutoSosEnabled(!autoSosEnabled);
        if (!autoSosEnabled) {
            // Simulate auto trigger after 5s for demo
            setTimeout(() => {
                alert("Smart SOS: Fall Detected! Initiating sequence...");
                navigate('/sos-active');
            }, 5000);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col relative overflow-hidden">
            {/* Header */}
            <div className="bg-white p-6 shadow-sm z-10 flex justify-between items-center">
                <div>
                    <h1 className="text-xl font-bold text-gray-900">
                        Hello, {profile?.fullName?.split(' ')[0] || 'User'}
                    </h1>
                    <p className="text-sm text-green-600 flex items-center gap-1">
                        <Activity className="w-4 h-4" /> System Ready
                    </p>
                </div>
                <div className="bg-gray-100 p-2 rounded-full">
                    <User className="w-6 h-6 text-gray-600" />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 flex flex-col items-center justify-center relative z-0">

                {/* Profile Card Summary */}
                <div className="w-full bg-white p-4 rounded-xl shadow-sm mb-8 border border-gray-100">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Medical ID</span>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md font-bold">Active</span>
                    </div>
                    {profile ? (
                        <div className="text-sm">
                            <p><span className="text-gray-500">Blood:</span> <span className="font-bold">{profile.bloodGroup}</span></p>
                            <p><span className="text-gray-500">Allergies:</span> <span className="font-bold text-red-500">{profile.allergies}</span></p>
                            <p><span className="text-gray-500">Emergency:</span> <span className="font-bold">{profile.iceName}</span></p>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400">No profile data found.</p>
                    )}
                </div>

                {/* SOS Button */}
                <div className="mb-12 transform scale-110">
                    <SOSButton onClick={handleSOS} />
                </div>

                {/* Smart SOS Toggle */}
                <div
                    onClick={toggleAutoSos}
                    className={`w-full p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${autoSosEnabled ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-gray-200'
                        }`}
                >
                    <div className="flex flex-col">
                        <span className={`font-bold ${autoSosEnabled ? 'text-indigo-700' : 'text-gray-700'}`}>Smart Auto-SOS</span>
                        <span className="text-xs text-gray-500">Triggers on fall/impact</span>
                    </div>
                    {autoSosEnabled ? (
                        <ToggleRight className="w-10 h-10 text-indigo-600" />
                    ) : (
                        <ToggleLeft className="w-10 h-10 text-gray-400" />
                    )}
                </div>
                {autoSosEnabled && (
                    <p className="text-xs text-indigo-500 mt-2 animate-pulse">
                        Monitoring actitvity... (Demo: triggers in 5s)
                    </p>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
