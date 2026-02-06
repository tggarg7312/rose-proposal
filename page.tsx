'use client';

import { useState, useEffect } from 'react';

export default function RosePage() {
  const [stage, setStage] = useState<'bud' | 'blooming' | 'bloomed' | 'floating' | 'message'>('bud');

  useEffect(() => {
    // Animation sequence timing
    const timers = [
      setTimeout(() => setStage('blooming'), 500),
      setTimeout(() => setStage('bloomed'), 2500),
      setTimeout(() => setStage('floating'), 3500),
      setTimeout(() => setStage('message'), 6500),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-100 via-rose-100 to-red-100">
      {/* Animated gradient background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-pink-200/50 via-transparent to-transparent animate-glow"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-pink-300 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        {/* Rose container */}
        <div className={`relative transition-all duration-1000 ${
          stage === 'floating' ? 'animate-floatUp' : ''
        }`}>
          <RoseAnimation stage={stage} />
        </div>

        {/* Final message */}
        {stage === 'message' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <h1 className="text-6xl md:text-8xl font-bold text-center mb-6 text-rose-600 animate-fadeIn">
              Happy Rose Day
            </h1>
            <div className="text-8xl md:text-9xl animate-fadeIn" style={{ animationDelay: '0.3s' }}>
              🌹
            </div>
            <p className="mt-8 text-2xl md:text-3xl text-gray-700 text-center animate-fadeIn" style={{ animationDelay: '0.6s' }}>
              I knew you'd say yes 💖
            </p>
            <p className="mt-4 text-lg md:text-xl text-gray-600 text-center animate-fadeIn" style={{ animationDelay: '0.9s' }}>
              Thank you for continuing this beautiful journey with me
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function RoseAnimation({ stage }: { stage: string }) {
  return (
    <svg
      width="300"
      height="300"
      viewBox="0 0 300 300"
      className={`${stage === 'blooming' ? 'animate-bloom' : ''} transition-opacity duration-1000 ${
        stage === 'message' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ filter: 'drop-shadow(0 10px 30px rgba(225, 29, 72, 0.3))' }}
    >
      {/* Stem */}
      <path
        d="M150 250 Q140 200 145 150"
        stroke="#22c55e"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        className={stage === 'bud' ? 'opacity-100' : 'opacity-100'}
      />
      
      {/* Leaf 1 */}
      <ellipse
        cx="135"
        cy="200"
        rx="15"
        ry="25"
        fill="#22c55e"
        transform="rotate(-30 135 200)"
        className={stage === 'bud' ? 'opacity-100' : 'opacity-100'}
      />
      
      {/* Leaf 2 */}
      <ellipse
        cx="155"
        cy="180"
        rx="15"
        ry="25"
        fill="#16a34a"
        transform="rotate(30 155 180)"
        className={stage === 'bud' ? 'opacity-100' : 'opacity-100'}
      />

      {/* Rose petals - outer layer */}
      <g className={`transition-all duration-2000 ${
        stage === 'bud' ? 'scale-30 opacity-50' : 
        stage === 'blooming' ? 'scale-100 opacity-100' : 
        'scale-100 opacity-100'
      }`} style={{ transformOrigin: '150px 120px' }}>
        {/* Outer petals */}
        <ellipse cx="150" cy="90" rx="35" ry="45" fill="#fb7185" transform="rotate(0 150 120)" />
        <ellipse cx="150" cy="90" rx="35" ry="45" fill="#f43f5e" transform="rotate(72 150 120)" />
        <ellipse cx="150" cy="90" rx="35" ry="45" fill="#fb7185" transform="rotate(144 150 120)" />
        <ellipse cx="150" cy="90" rx="35" ry="45" fill="#f43f5e" transform="rotate(216 150 120)" />
        <ellipse cx="150" cy="90" rx="35" ry="45" fill="#fb7185" transform="rotate(288 150 120)" />
      </g>

      {/* Rose petals - middle layer */}
      <g className={`transition-all duration-2000 ${
        stage === 'bud' ? 'scale-20 opacity-30' : 
        stage === 'blooming' ? 'scale-80 opacity-100' : 
        'scale-100 opacity-100'
      }`} style={{ transformOrigin: '150px 120px', transitionDelay: '0.2s' }}>
        <ellipse cx="150" cy="100" rx="28" ry="38" fill="#e11d48" transform="rotate(36 150 120)" />
        <ellipse cx="150" cy="100" rx="28" ry="38" fill="#be123c" transform="rotate(108 150 120)" />
        <ellipse cx="150" cy="100" rx="28" ry="38" fill="#e11d48" transform="rotate(180 150 120)" />
        <ellipse cx="150" cy="100" rx="28" ry="38" fill="#be123c" transform="rotate(252 150 120)" />
        <ellipse cx="150" cy="100" rx="28" ry="38" fill="#e11d48" transform="rotate(324 150 120)" />
      </g>

      {/* Rose petals - inner layer */}
      <g className={`transition-all duration-2000 ${
        stage === 'bud' ? 'scale-10 opacity-20' : 
        stage === 'blooming' ? 'scale-60 opacity-100' : 
        'scale-100 opacity-100'
      }`} style={{ transformOrigin: '150px 120px', transitionDelay: '0.4s' }}>
        <ellipse cx="150" cy="110" rx="20" ry="30" fill="#9f1239" transform="rotate(0 150 120)" />
        <ellipse cx="150" cy="110" rx="20" ry="30" fill="#881337" transform="rotate(90 150 120)" />
        <ellipse cx="150" cy="110" rx="20" ry="30" fill="#9f1239" transform="rotate(180 150 120)" />
        <ellipse cx="150" cy="110" rx="20" ry="30" fill="#881337" transform="rotate(270 150 120)" />
      </g>

      {/* Center bud */}
      <circle
        cx="150"
        cy="120"
        r={stage === 'bud' ? '15' : '12'}
        fill="#be123c"
        className="transition-all duration-1000"
      />
      <circle
        cx="150"
        cy="120"
        r={stage === 'bud' ? '8' : '6'}
        fill="#9f1239"
        className="transition-all duration-1000"
      />
    </svg>
  );
}
