import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const SOSButton = ({ onClick, disabled }) => {
    return (
        <div className="relative flex items-center justify-center">
            {/* Outer Pulse Rings */}
            {!disabled && (
                <>
                    <motion.div
                        className="absolute rounded-full bg-red-500 opacity-20"
                        animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                        style={{ width: '100%', height: '100%' }}
                    />
                    <motion.div
                        className="absolute rounded-full bg-red-500 opacity-20"
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                        style={{ width: '100%', height: '100%' }}
                    />
                </>
            )}

            {/* Main Button using HTML button for accessibility */}
            <button
                onClick={onClick}
                disabled={disabled}
                className={`
                    relative z-10 flex flex-col items-center justify-center
                    w-48 h-48 rounded-full shadow-2xl border-4 border-white
                    transition-transform active:scale-95
                    ${disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 cursor-pointer'}
                `}
                aria-label="Activate Emergency SOS"
            >
                <Heart className="w-16 h-16 text-white mb-2 fill-current" />
                <span className="text-2xl font-bold text-white tracking-wider">SOS</span>
                <span className="text-xs text-white/80 mt-1 uppercase font-semibold">Tap for Help</span>
            </button>
        </div>
    );
};

export default SOSButton;
