import React, { useEffect, useState } from 'react';
import { CheckCircle, Clock, MapPin, Phone } from 'lucide-react';
import LocationCard from '../components/LocationCard';

const EmergencyStatus = () => {
    const [summary, setSummary] = useState(null);
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const savedSummary = localStorage.getItem('emergencySummary');
        const savedProfile = localStorage.getItem('medicalProfile');
        if (savedSummary) setSummary(JSON.parse(savedSummary));
        if (savedProfile) setProfile(JSON.parse(savedProfile));
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6 space-y-6 flex flex-col">
            <div className="bg-green-100 border border-green-200 rounded-2xl p-6 text-center shadow-sm animate-fade-in-up">
                <div className="bg-white p-3 rounded-full inline-block mb-4 shadow-sm">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                </div>
                <h1 className="text-2xl font-black text-green-800">HELP ON THE WAY</h1>
                <p className="text-green-700 mt-2 font-medium">Ambulance dispatched. Hospital notified.</p>
            </div>

            <LocationCard eta="8 min" />

            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                    <h3 className="text-lg font-bold text-gray-900">Medical Report</h3>
                    <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded font-bold">LIVE</span>
                </div>

                {summary && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-3 rounded-xl">
                                <span className="text-xs text-gray-500 block mb-1">Conscious</span>
                                <span className="font-bold text-gray-900">{summary.conscious || 'Yes'}</span>
                            </div>
                            <div className="bg-red-50 p-3 rounded-xl border border-red-100">
                                <span className="text-xs text-red-500 block mb-1">Pain Level</span>
                                <span className="font-bold text-red-700">{summary.pain || 'Unknown'}</span>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between border-b border-dashed border-gray-200 pb-2">
                                <span className="text-gray-500 text-sm">Bleeding</span>
                                <span className="font-bold text-gray-900">{summary.bleeding || 'No'}</span>
                            </div>
                            <div className="flex justify-between border-b border-dashed border-gray-200 pb-2">
                                <span className="text-gray-500 text-sm">Breathing</span>
                                <span className="font-bold text-gray-900">{summary.breathing || 'Normal'}</span>
                            </div>
                        </div>
                    </div>
                )}

                {profile && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <p className="text-xs text-gray-400 uppercase font-bold mb-2">Critical History</p>
                        <div className="flex flex-wrap gap-2">
                            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Blood: {profile.bloodGroup}</span>
                            {profile.allergies && (
                                <span className="bg-red-50 text-red-600 border border-red-100 px-3 py-1 rounded-full text-sm font-medium">Allergy: {profile.allergies}</span>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                    <h4 className="font-bold text-blue-900">Hospital Alerted</h4>
                    <p className="text-blue-700 text-sm">St. Mary's General • Trauma Center</p>
                </div>
            </div>

            <button className="w-full bg-white text-gray-500 py-4 rounded-xl font-bold border border-gray-200 flex items-center justify-center gap-2 shadow-sm">
                <Phone className="w-5 h-5" /> Contact Hospital
            </button>
        </div>
    );
};

export default EmergencyStatus;
