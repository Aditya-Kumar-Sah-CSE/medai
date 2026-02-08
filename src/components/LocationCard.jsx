import React from 'react';
import { MapPin, Navigation, Ambulance } from 'lucide-react';

const LocationCard = ({ eta }) => {
    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
            {/* Mock Map Visual */}
            <div className="h-48 bg-blue-50 relative w-full flex items-center justify-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=40.714728,-73.998672&zoom=14&size=600x300&maptype=roadmap&key=YOUR_API_KEY_HERE')] bg-cover bg-center grayscale opacity-80">
                <div className="absolute inset-0 bg-blue-900/10" />

                {/* Pulse Pin */}
                <div className="relative z-10 flex flex-col items-center">
                    <div className="relative">
                        <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></div>
                        <MapPin className="relative z-10 w-10 h-10 text-red-600 fill-current drop-shadow-lg" />
                    </div>
                </div>
            </div>

            <div className="p-5">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Ambulance En Route</h4>
                        <p className="text-gray-500 text-sm">City General Hospital</p>
                    </div>
                    <div className="text-right">
                        <span className="block text-2xl font-bold text-blue-600">{eta}</span>
                        <span className="text-xs text-gray-400 uppercase font-bold">Estimated Arrival</span>
                    </div>
                </div>

                <a
                    href="https://www.google.com/maps"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
                >
                    <Navigation className="w-5 h-5" />
                    Open in Maps
                </a>
            </div>
        </div>
    );
};

export default LocationCard;
