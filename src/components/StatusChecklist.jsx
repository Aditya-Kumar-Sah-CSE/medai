import React from 'react';
import { CheckCircle2, Circle, Loader2 } from 'lucide-react';

const StatusItem = ({ label, status }) => {
    // status: 'pending' | 'loading' | 'completed'

    let icon;
    let colorClass;

    switch (status) {
        case 'completed':
            icon = <CheckCircle2 className="w-6 h-6 text-green-500" />;
            colorClass = "text-gray-900 font-medium";
            break;
        case 'loading':
            icon = <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />;
            colorClass = "text-blue-600 font-medium";
            break;
        default:
            icon = <Circle className="w-6 h-6 text-gray-300" />;
            colorClass = "text-gray-400";
    }

    return (
        <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
            {icon}
            <span className={`text-lg transition-colors ${colorClass}`}>{label}</span>
        </div>
    );
};

const StatusChecklist = ({ steps }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md mx-auto">
            <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-4">Emergency Protocols</h3>
            <div className="flex flex-col">
                {steps.map((step, index) => (
                    <StatusItem key={index} label={step.label} status={step.status} />
                ))}
            </div>
        </div>
    );
};

export default StatusChecklist;
