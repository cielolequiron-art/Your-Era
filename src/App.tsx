import React, { useState } from 'react';

export default function App() {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="min-h-screen w-full bg-[#C3D7DC] text-[#1D2B30] flex flex-col items-center justify-center px-6 py-12 select-none">
      <div className="w-full max-w-3xl flex flex-col items-center text-center gap-8">
        {!imgError ? (
          <img
            src="/assets/aistudio/Down-Website-Server-1500_800_c6a89b86.jpg"
            alt="Server is down illustration"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full max-w-2xl h-auto rounded-lg object-contain pointer-events-none"
          />
        ) : (
          <div className="w-full max-w-xl aspect-[15/8] rounded-lg bg-[#DCE9EC] border border-[#9BB7BE] flex flex-col items-center justify-center p-8">
            <svg
              viewBox="0 0 120 90"
              className="w-32 h-24 text-[#0D6E8A]"
              fill="none"
              aria-hidden="true"
            >
              <rect x="10" y="10" width="100" height="65" rx="6" stroke="currentColor" strokeWidth="4" fill="#FFFFFF" />
              <path d="M40 30 L50 40 M50 30 L40 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M70 30 L80 40 M80 30 L70 40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M45 58 Q60 46 75 58" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              <path d="M46 75 L42 84 H78 L74 75" stroke="#334155" strokeWidth="4" strokeLinejoin="round" />
            </svg>
          </div>
        )}

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#1D2B30] uppercase">
          SERVER IS DOWN
        </h1>
      </div>
    </main>
  );
}
