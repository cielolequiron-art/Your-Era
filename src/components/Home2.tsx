import React from 'react';

export const Home2: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen h-screen overflow-hidden bg-[#18181B] flex items-center justify-center">
      {/* Full-bleed stretched image covering the whole page */}
      <img
        src="https://i.imgur.com/rqfiLPV.jpeg"
        alt="Your Era - HOME 2"
        className="w-full h-full min-h-screen h-screen object-cover object-center select-none block"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};
