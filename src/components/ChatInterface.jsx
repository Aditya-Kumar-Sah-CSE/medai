import React, { useRef, useEffect } from 'react';
import { Bot, Send } from 'lucide-react';

const ChatInterface = ({ messages, onResponse }) => {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleQuickReply = (value) => {
        onResponse(value);
    };

    return (
        <div className="flex flex-col h-full bg-gray-50 rounded-xl overflow-hidden shadow-inner border border-gray-200">
            {/* Chat Header */}
            <div className="bg-blue-600 p-4 flex items-center gap-3 shadow-md">
                <div className="bg-white/20 p-2 rounded-full">
                    <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="text-white font-bold text-lg">Medical AI Assistant</h3>
                    <p className="text-blue-100 text-xs">Triage Bot • Active</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div
                            className={`
                                max-w-[80%] rounded-2xl p-4 text-lg shadow-sm
                                ${msg.sender === 'user'
                                    ? 'bg-blue-600 text-white rounded-br-none'
                                    : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'}
                            `}
                        >
                            {msg.text}
                        </div>
                    </div>
                ))}

                {/* Typing Indicator Mockup */}
                {messages.length > 0 && messages[messages.length - 1].sender === 'user' && (
                    <div className="flex justify-start">
                        <div className="bg-white text-gray-400 border border-gray-200 rounded-2xl rounded-bl-none p-3 px-4 shadow-sm text-sm italic">
                            Analyzing...
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions (Contextual based on last bot message) */}
            <div className="p-4 bg-white border-t border-gray-200">
                <div className="grid grid-cols-2 gap-3">
                    <button
                        onClick={() => handleQuickReply('Yes')}
                        className="bg-green-100 text-green-800 hover:bg-green-200 font-bold py-4 rounded-xl border border-green-200 active:scale-95 transition-all text-xl"
                    >
                        YES
                    </button>
                    <button
                        onClick={() => handleQuickReply('No')}
                        className="bg-red-100 text-red-800 hover:bg-red-200 font-bold py-4 rounded-xl border border-red-200 active:scale-95 transition-all text-xl"
                    >
                        NO
                    </button>
                </div>
                <div className="mt-3 grid grid-cols-1">
                    <button
                        onClick={() => handleQuickReply("I don't know")}
                        className="bg-gray-100 text-gray-600 font-medium py-3 rounded-xl active:bg-gray-200"
                    >
                        I don't know
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
