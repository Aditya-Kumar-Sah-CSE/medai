import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Heart, Phone, ChevronRight, Save } from 'lucide-react';

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        age: '',
        gender: '',
        phone: '',
        bloodGroup: '',
        hCondition: '',
        medications: '',
        allergies: '',
        iceName: '',
        icePhone: '',
        iceRelation: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleNext = () => {
        setStep(prev => prev + 1);
    };

    const handleSave = () => {
        localStorage.setItem('medicalProfile', JSON.stringify(formData));
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Progress Header */}
            <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
                <div className="flex items-center justify-between mb-2">
                    <h1 className="text-xl font-bold text-gray-900">Medical Profile</h1>
                    <span className="text-sm font-medium text-blue-600">Step {step}/3</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div
                        className="bg-blue-600 h-full transition-all duration-300 ease-out"
                        style={{ width: `${(step / 3) * 100}%` }}
                    />
                </div>
            </div>

            <div className="flex-1 p-6 space-y-6 max-w-lg mx-auto w-full">

                {/* Step 1: Personal Info */}
                {step === 1 && (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <User className="text-blue-600 w-6 h-6" />
                            <h2 className="text-lg font-semibold text-gray-700">Who are you?</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                                    <input
                                        type="number"
                                        name="age"
                                        value={formData.age}
                                        onChange={handleChange}
                                        placeholder="25"
                                        className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Gender (Opt)</label>
                                    <select
                                        name="gender"
                                        value={formData.gender}
                                        onChange={handleChange}
                                        className="w-full p-4 border border-gray-300 rounded-xl bg-white outline-none focus:border-blue-500"
                                    >
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+1 234 567 8900"
                                    className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: Medical Info */}
                {step === 2 && (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <Heart className="text-red-500 w-6 h-6" />
                            <h2 className="text-lg font-semibold text-gray-700">Medical History</h2>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                                <select
                                    name="bloodGroup"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                    className="w-full p-4 border border-gray-300 rounded-xl bg-white outline-none focus:border-red-500"
                                >
                                    <option value="">Select Blood Group</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Chronic Diseases</label>
                                <input
                                    type="text"
                                    name="hCondition"
                                    value={formData.hCondition}
                                    onChange={handleChange}
                                    placeholder="e.g., Diabetes, Asthma (Separate by comma)"
                                    className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-red-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Allergies</label>
                                <input
                                    type="text"
                                    name="allergies"
                                    value={formData.allergies}
                                    onChange={handleChange}
                                    placeholder="e.g., Peanuts, Penicillin"
                                    className="w-full p-4 border border-red-200 bg-red-50 text-red-900 rounded-xl outline-none focus:border-red-500"
                                />
                                <p className="text-xs text-red-500 mt-1">This is critical for emergency responders.</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Emergency Contacts */}
                {step === 3 && (
                    <div className="animate-fade-in space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <Phone className="text-green-600 w-6 h-6" />
                            <h2 className="text-lg font-semibold text-gray-700">Emergency Contact</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 mb-4">
                                <p className="text-sm text-blue-800">
                                    This person will be notified immediately when you trigger SOS.
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name</label>
                                <input
                                    type="text"
                                    name="iceName"
                                    value={formData.iceName}
                                    onChange={handleChange}
                                    placeholder="Mom, Partner, etc."
                                    className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-green-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="icePhone"
                                    value={formData.icePhone}
                                    onChange={handleChange}
                                    placeholder="+1 000 000 0000"
                                    className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-green-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Relationship</label>
                                <input
                                    type="text"
                                    name="iceRelation"
                                    value={formData.iceRelation}
                                    onChange={handleChange}
                                    placeholder="e.g., Father, Wife"
                                    className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-green-500"
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Actions */}
            <div className="p-6 bg-white border-t border-gray-100">
                {step < 3 ? (
                    <button
                        onClick={handleNext}
                        className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                    >
                        Continue <ChevronRight className="w-5 h-5" />
                    </button>
                ) : (
                    <button
                        onClick={handleSave}
                        className="w-full bg-green-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                    >
                        Save Medical Profile <Save className="w-5 h-5" />
                    </button>
                )}
                <p className="text-center text-xs text-gray-400 mt-4">
                    Data is stored locally on your device for fast emergency access.
                </p>
            </div>
        </div>
    );
};

export default Onboarding;
