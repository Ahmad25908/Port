// PROFESSIONAL PORTFOLIO AGENT – Fast, attractive, client-converting – 100% Gemini AntiGravity 2025

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useChat } from "@ai-sdk/react";

const PortfolioAgent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const { messages, input, handleInputChange, handleSubmit, isLoading, error } = useChat({
        api: '/api/chat',
    });

    // Show tooltip on first visit
    useEffect(() => {
        const hasSeenTooltip = localStorage.getItem('ai-twin-tooltip-seen');
        if (!hasSeenTooltip) {
            setTimeout(() => setShowTooltip(true), 2000);
            setTimeout(() => {
                setShowTooltip(false);
                localStorage.setItem('ai-twin-tooltip-seen', 'true');
            }, 7000);
        }
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const quickActions = [
        {
            label: "📅 Book Call",
            action: () => window.open('https://calendly.com/ahmadhassan41093/15min', '_blank')
        },
        {
            label: "💬 WhatsApp",
            action: () => window.open('https://wa.me/923244109392?text=Hi%20Ahmad!%20I%20saw%20your%20portfolio%20and%20AI%20Twin!', '_blank')
        },
        {
            label: "📧 Email",
            action: () => window.location.href = 'mailto:ahmadhassan41093@gmail.com?subject=Portfolio%20Inquiry'
        },
    ];

    return (
        <>
            {/* Floating Neon Orb Button */}
            <motion.div
                className="fixed bottom-6 right-6 z-50"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
            >
                {/* Tooltip */}
                <AnimatePresence>
                    {showTooltip && !isOpen && (
                        <motion.div
                            initial={{ opacity: 0, x: 20, y: 10 }}
                            animate={{ opacity: 1, x: 0, y: 0 }}
                            exit={{ opacity: 0, x: 20, y: 10 }}
                            className="absolute bottom-full right-0 mb-4 px-5 py-3 bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 rounded-xl text-white text-sm font-bold whitespace-nowrap shadow-[0_0_30px_rgba(168,85,247,0.6)]"
                        >
                            👋 Meet Ahmad&apos;s AI Twin!
                            <div className="absolute bottom-0 right-8 transform translate-y-1/2 rotate-45 w-3 h-3 bg-purple-500"></div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Neon Orb Button */}
                <motion.button
                    onClick={() => setIsOpen(!isOpen)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="relative w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 via-purple-500 to-cyan-500 shadow-[0_0_50px_rgba(168,85,247,0.8)] flex items-center justify-center cursor-pointer group overflow-hidden"
                >
                    {/* Animated Pulse Ring */}
                    <motion.div
                        className="absolute inset-0 rounded-full bg-purple-500/40"
                        animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.5, 0, 0.5]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />

                    {/* Second Pulse Ring */}
                    <motion.div
                        className="absolute inset-0 rounded-full bg-cyan-500/40"
                        animate={{
                            scale: [1, 1.4, 1],
                            opacity: [0.5, 0, 0.5]
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                    />

                    {/* Glass Inner Circle */}
                    <div className="relative z-10 w-16 h-16 rounded-full bg-black/40 backdrop-blur-md border-2 border-white/20 flex items-center justify-center">
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    className="text-white text-2xl font-bold"
                                >
                                    ✕
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="ah"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    className="flex flex-col items-center"
                                >
                                    <div className="text-white text-2xl font-black">AH</div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Online Badge */}
                    {!isOpen && (
                        <motion.div
                            className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-black flex items-center justify-center"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <div className="w-2.5 h-2.5 bg-white rounded-full"></div>
                        </motion.div>
                    )}
                </motion.button>
            </motion.div >

            {/* Chat Window */}
            <AnimatePresence>
                {
                    isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed bottom-28 right-6 z-50 w-[90vw] md:w-[420px] h-[75vh] md:h-[650px] max-h-[650px]"
                        >
                            {/* Matrix Background Effect */}
                            <div className="absolute inset-0 rounded-3xl overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
                                {/* Subtle Matrix Rain */}
                                <div className="absolute inset-0 opacity-5">
                                    {[...Array(20)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute text-green-500 text-xs font-mono"
                                            style={{ left: `${i * 5}%`, top: -20 }}
                                            animate={{ y: [0, 800] }}
                                            transition={{
                                                duration: Math.random() * 3 + 2,
                                                repeat: Infinity,
                                                delay: Math.random() * 2
                                            }}
                                        >
                                            {String.fromCharCode(Math.random() * 26 + 65)}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Chat Container */}
                            <div className="relative h-full bg-black/40 backdrop-blur-3xl border-2 border-purple-500/50 rounded-3xl shadow-[0_0_80px_rgba(168,85,247,0.5)] flex flex-col overflow-hidden">
                                {/* Header */}
                                <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-500 p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        {/* Avatar with Glow */}
                                        <div className="relative">
                                            <div className="absolute inset-0 bg-purple-500 rounded-full blur-md animate-pulse"></div>
                                            <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center text-white font-black text-lg border-2 border-white/30">
                                                AT
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="text-white font-black text-lg">Ahmad&apos;s AI Twin</h3>
                                            <p className="text-xs text-white/90 flex items-center gap-1.5">
                                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                                Online • 3 spots left
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="text-white/80 hover:text-white transition-colors"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Messages */}
                                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                                    {/* Welcome Message */}
                                    {messages.length === 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/40 rounded-2xl p-4 text-sm"
                                        >
                                            <p className="font-black text-white mb-2 text-base">👋 Hi! I&apos;m Ahmad&apos;s AI Twin</p>
                                            <p className="text-sm text-gray-300 mb-3">Professional AI agent here to help you connect with Ahmad!</p>
                                            <ul className="space-y-1.5 text-xs text-gray-400">
                                                <li className="flex items-center gap-2">
                                                    <span className="text-purple-400">▸</span>
                                                    Learn about AI-powered SaaS projects
                                                </li>
                                                <li className="flex items-center gap-2">
                                                    <span className="text-cyan-400">▸</span>
                                                    Discuss your project idea
                                                </li>
                                                <li className="flex items-center gap-2">
                                                    <span className="text-purple-400">▸</span>
                                                    Book a 15-min discovery call
                                                </li>
                                            </ul>
                                        </motion.div>
                                    )}

                                    {/* Chat Messages */}
                                    {messages.map((message, index) => (
                                        <motion.div
                                            key={message.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[85%] rounded-2xl p-3.5 ${message.role === 'user'
                                                    ? 'bg-gradient-to-br from-purple-600 to-purple-500 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]'
                                                    : 'bg-white/10 backdrop-blur-md text-gray-100 border border-white/20 shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                                                    }`}
                                            >
                                                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                                                    {message.content}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {/* Loading Indicator */}
                                    {isLoading && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex justify-start"
                                        >
                                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3.5">
                                                <div className="flex gap-1.5">
                                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Error Message */}
                                    {error && (
                                        <div className="bg-red-500/20 border border-red-500/40 rounded-2xl p-3 text-sm text-red-200">
                                            ⚠️ {error.message}
                                        </div>
                                    )}

                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Quick Actions */}
                                {messages.length > 0 && (
                                    <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
                                        {quickActions.map((action, i) => (
                                            <motion.button
                                                key={i}
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={action.action}
                                                className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-purple-500/30 hover:border-purple-500/60 rounded-full text-xs text-gray-300 whitespace-nowrap transition-all backdrop-blur-sm"
                                            >
                                                {action.label}
                                            </motion.button>
                                        ))}
                                    </div>
                                )}

                                {/* Input */}
                                <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-black/20">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={handleInputChange}
                                            placeholder="Ask me anything..."
                                            className="flex-1 px-4 py-3 bg-white/5 border border-purple-500/30 focus:border-purple-500 rounded-xl text-white placeholder-gray-500 focus:outline-none transition-all backdrop-blur-sm"
                                            disabled={isLoading}
                                        />
                                        <motion.button
                                            type="submit"
                                            disabled={isLoading || !input.trim()}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="px-5 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl text-white font-bold shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:shadow-[0_0_30px_rgba(168,85,247,0.7)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                            </svg>
                                        </motion.button>
                                    </div>
                                    <p className="text-[10px] text-gray-600 mt-2 text-center font-mono">
                                        Powered by Gemini 1.5 Flash ⚡
                                    </p>
                                </form>
                            </div>
                        </motion.div>
                    )
                }
            </AnimatePresence >
        </>
    );
};

export default PortfolioAgent;
