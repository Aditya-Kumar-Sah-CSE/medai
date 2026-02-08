import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusChecklist from '../components/StatusChecklist';
import LocationCard from '../components/LocationCard';
import { ShieldCheck, ArrowRight, Phone, AlertOctagon } from 'lucide-react';

const ActiveSOS = () => {
    const navigate = useNavigate();
    const [steps, setSteps] = useState([
        { label: 'Acquiring GPS Location', status: 'loading' },
        { label: 'Notifying Hospitals', status: 'pending' },
        { label: 'Alerting Emergency Contacts', status: 'pending' },
        { label: 'Preparing AI Triage', status: 'pending' },
    ]);
    const [seconds, setSeconds] = useState(0);

    // Timer
    useEffect(() => {
        const interval = setInterval(() => setSeconds(s => s + 1), 1000);
        return () => clearInterval(interval);
    }, []);

    // Simulate progress
    useEffect(() => {
        const timers = [
            setTimeout(() => updateStep(0, 'completed'), 1500),
            setTimeout(() => {
                updateStep(1, 'loading');
                updateStep(0, 'completed'); // ensure
            }, 1500),
            setTimeout(() => updateStep(1, 'completed'), 3000),
            setTimeout(() => updateStep(2, 'loading'), 3000),
            setTimeout(() => updateStep(2, 'completed'), 4500),
            setTimeout(() => updateStep(3, 'loading'), 5000),
            setTimeout(() => {
                updateStep(3, 'completed');
                // Navigate to bot after sequence
                setTimeout(() => navigate('/medical-bot'), 1500);
            }, 7000),
        ];
        return () => timers.forEach(clearTimeout);
    }, [navigate]);

    const updateStep = (index, status) => {
        setSteps(prev => {
            const newSteps = [...prev];
            newSteps[index] = { ...newSteps[index], status };
            return newSteps;
        });
    };

    const formatTime = (totalSeconds) => {
        const m = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    return (
        <div className="min-h-screen bg-red-50 p-6 flex flex-col relative overflow-hidden">
            {/* Background Pulse Animation */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-200 rounded-full opacity-20 animate-pulse-slow blur-3xl"></div>
            </div>

            <div className="flex items-center justify-between mb-8 z-10">
                <div className="flex items-center gap-3">
                    <div className="relative flex h-10 w-10 items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-8 w-8 bg-red-600 items-center justify-center">
                            <AlertOctagon className="w-5 h-5 text-white" />
                        </span>
                    </div>
                    <div>
                        <h1 className="text-2xl font-black text-gray-900 leading-none">
                            SOS ACTIVE
                        </h1>
                        <p className="text-xs font-bold text-red-600 tracking-wider uppercase">Emergency Protocol</p>
                    </div>
                </div>
                <div className="bg-red-100 px-4 py-2 rounded-lg border border-red-200">
                    <span className="text-red-700 font-mono font-black text-xl">{formatTime(seconds)}</span>
                </div>
            </div>

            <div className="space-y-6 flex-1 z-10">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-red-100 shadow-xl">
                    <StatusChecklist steps={steps} />
                </div>

                {steps[0].status === 'completed' && (
                    <div className="animate-slide-up">
                        <LocationCard eta="--:--" />
                    </div>
                )}
            </div>

            <div className="mt-6 z-10 space-y-3">
                <button
                    onClick={() => navigate('/medical-bot')}
                    className="w-full bg-red-600 text-white py-5 rounded-2xl font-bold text-lg shadow-lg shadow-red-200 flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                    Provide Medical Info <ArrowRight className="w-6 h-6" />
                </button>
                <button className="w-full bg-white text-gray-500 py-3 rounded-xl font-medium text-sm border border-gray-200 flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" /> Call Emergency Contacts
                </button>
            </div>
        </div>
    );
};

export default ActiveSOS;
