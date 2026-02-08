import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, LogIn, ShieldAlert } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    const handleLogin = () => {
        // Simulating login for demo
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 relative">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-600 rounded-b-[3rem] shadow-lg -z-10" />

            <div className="text-center mb-10 mt-10">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4">
                    <ShieldAlert className="w-8 h-8 text-blue-600" />
                </div>
                <h1 className="text-3xl font-black text-white tracking-tight mb-2">
                    MedAI Response
                </h1>
                <p className="text-blue-100 text-lg font-medium">
                    Your Personal Emergency Assistant
                </p>
            </div>

            <div className="w-full max-w-sm space-y-4 relative z-10">
                <button
                    onClick={() => navigate('/onboarding')}
                    className="w-full bg-white text-blue-900 border-2 border-transparent hover:border-blue-100 p-6 rounded-2xl shadow-xl flex items-center gap-4 transition-all active:scale-95 group"
                >
                    <div className="bg-blue-100 p-3 rounded-full group-hover:bg-blue-200 transition-colors">
                        <UserPlus className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-lg font-bold">New User</h3>
                        <p className="text-sm text-gray-500">Create your medical profile</p>
                    </div>
                </button>

                <button
                    onClick={handleLogin}
                    className="w-full bg-blue-800 text-white p-6 rounded-2xl shadow-xl flex items-center gap-4 transition-all active:scale-95 hover:bg-blue-900 group"
                >
                    <div className="bg-blue-700 p-3 rounded-full group-hover:bg-blue-600 transition-colors">
                        <LogIn className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-lg font-bold">Login User</h3>
                        <p className="text-sm text-blue-200">Access saved profile</p>
                    </div>
                </button>
            </div>

            <p className="mt-8 text-gray-400 text-sm">
                Secure. Fast. Lifesaving.
            </p>
        </div>
    );
};

export default Home;
