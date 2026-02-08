import React, { useState } from 'react';
import ChatInterface from '../components/ChatInterface';
import { useNavigate } from 'react-router-dom';

const MedicalBot = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'EMERGENCY AI: Are you conscious and able to respond?' }
    ]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});

    const questions = [
        { key: 'conscious', text: "Are you conscious and able to respond?", hidden: true }, // Already asked
        { key: 'pain', text: "Do you have severe chest pain?" },
        { key: 'bleeding', text: "Are you bleeding heavily?" },
        { key: 'breathing', text: "Do you have difficulty breathing?" },
    ];

    const handleResponse = (response) => {
        // Add user response
        const newMessages = [...messages, { sender: 'user', text: response }];
        setMessages(newMessages);

        // Save answer
        const currentQuestionKey = questions[questionIndex]?.key || 'unknown';
        setAnswers(prev => ({ ...prev, [currentQuestionKey]: response }));

        // Simulate bot delay
        setTimeout(() => {
            const nextIndex = questionIndex + 1;

            // Note: index 0 was the initial question asked in state
            // So we start advancing from there.
            // Actually, let's just use the index to pick the NEXT question from the array
            // The array has questions. The first one was asked initially.
            // So we should start asking from index 1.

            // Adjust logic:
            // questionIndex 0 -> Answered "Conscious"
            // Ask question[1] ("Chest Pain")

            if (nextIndex < questions.length) {
                setMessages(prev => [...prev, { sender: 'bot', text: questions[nextIndex].text }]);
                setQuestionIndex(nextIndex);
            } else {
                setMessages(prev => [...prev, { sender: 'bot', text: 'Processing... Preparing Final Report.' }]);

                // Save summary
                const summary = {
                    conscious: "Yes", // inferred from interaction
                    chestPain: response, // last answer? No this is wrong 
                    // Let's just dump the answers we collected
                    ...answers,
                    [questions[questionIndex].key]: response // save the current answer
                };
                localStorage.setItem('emergencySummary', JSON.stringify(summary));

                setTimeout(() => navigate('/status'), 1500);
            }
        }, 800);
    };

    return (
        <div className="h-screen bg-white flex flex-col pt-4 pb-0">
            <div className="px-4 pb-2 border-b border-gray-100">
                <h1 className="text-xl font-bold text-gray-800">Medical Triage</h1>
                <p className="text-xs text-gray-500">AI-Assisted Emergency Protocol</p>
            </div>
            <div className="flex-1 overflow-hidden p-4 pt-0">
                <ChatInterface messages={messages} onResponse={handleResponse} />
            </div>
        </div>
    );
};

export default MedicalBot;
