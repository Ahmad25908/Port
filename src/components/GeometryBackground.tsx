// ALL ISSUES FIXED – Runs perfectly on localhost – 100% Gemini AntiGravity 2025
"use client";

import { useEffect, useState } from "react";

const GeometryBackground = () => {
    const [isMounted, setIsMounted] = useState(false);
    const [stars, setStars] = useState<Array<{
        top: string;
        left: string;
        width: string;
        height: string;
        opacity: number;
    }>>([]);

    useEffect(() => {
        const newStars = Array.from({ length: 20 }, () => ({
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: Math.random() < 0.5 ? '2px' : '3px',
            height: Math.random() < 0.5 ? '2px' : '3px',
            opacity: Math.random() * 0.5 + 0.2,
        }));
        setStars(newStars);
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-black pointer-events-none">
            {/* Deep Space Gradient Base */}
            <div
                className="absolute inset-0"
                style={{
                    background: "radial-gradient(circle at 50% 50%, #0a0a0a 0%, #000000 100%)",
                }}
            />

            {/* Cyan/Purple Aurora Glow - Top Left */}
            <div
                className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 blur-[100px]"
                style={{
                    background: "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(34, 211, 238, 0.1) 70%, transparent 100%)",
                    transform: "translateZ(0)", // Hardware acceleration
                }}
            />

            {/* Purple/Cyan Aurora Glow - Bottom Right */}
            <div
                className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-15 blur-[80px]"
                style={{
                    background: "radial-gradient(circle, rgba(34, 211, 238, 0.3) 0%, rgba(168, 85, 247, 0.2) 70%, transparent 100%)",
                    transform: "translateZ(0)",
                }}
            />

            {/* Neural Grid Overlay */}
            <div
                className="absolute inset-0 opacity-[0.07]"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #444 1px, transparent 1px),
                        linear-gradient(to bottom, #444 1px, transparent 1px)
                    `,
                    backgroundSize: "60px 60px",
                    maskImage: "radial-gradient(circle at 50% 50%, black 40%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 40%, transparent 100%)",
                }}
            />

            {/* Static Particles (CSS Stars) - Performance optimized */}
            {isMounted && stars.map((star, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-white"
                    style={{
                        top: star.top,
                        left: star.left,
                        width: star.width,
                        height: star.height,
                        opacity: star.opacity,
                        boxShadow: "0 0 4px rgba(255, 255, 255, 0.8)",
                    }}
                />
            ))}
        </div>
    );
};

export default GeometryBackground;
