import React, { useState } from 'react';
import FallingPetals from './FallingPetals';
import ApricotBlossomTree from './ApricotBlossomTree';

interface StartScreenProps {
  onStart: () => void;
}

// Starry Background Component
const StarryBackground: React.FC = () => {
    const stars = Array.from({ length: 100 }).map((_, i) => {
        const style: React.CSSProperties = {
            position: 'absolute',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            backgroundColor: 'white',
            borderRadius: '50%',
            animation: `star-twinkle ${2 + Math.random() * 3}s infinite alternate`,
            animationDelay: `${Math.random() * 3}s`,
        };
        return <div key={i} style={style} />;
    });
    return <div className="fixed inset-0 z-0">{stars}</div>;
};


const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [isExiting, setIsExiting] = useState(false);

  const handleStartClick = () => {
    setIsExiting(true);
    setTimeout(onStart, 500); // Tương ứng với thời gian của hiệu ứng fade-out
  };

  return (
    <div className={`relative w-full min-h-screen bg-deep-space flex flex-col items-center p-4 overflow-hidden ${isExiting ? 'fade-out' : 'fade-in'}`}>
      <StarryBackground />
      <ApricotBlossomTree progress={1} />
      <FallingPetals />
      
      <main className="flex flex-col items-center justify-around text-center flex-grow w-full z-10 py-12 sm:py-24">
        <div className="w-full text-center">
          <h1 className="font-berkshire text-5xl sm:text-6xl md:text-7xl bg-gradient-to-r from-[#fef5fa] to-[#c4b5fd] bg-clip-text text-transparent drop-shadow-[0_5px_15px_rgba(196,181,253,0.4)]">
            MemoirME
          </h1>
          <p className="text-[#fef5fa]/80 text-lg mt-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">Viết Lên Câu Chuyện Của Bạn</p>
        </div>

        <button
          onClick={handleStartClick}
          className="relative overflow-hidden w-64 px-8 py-4 bg-gradient-to-r from-[#7d54f8]/80 to-[#a78bfa]/80 backdrop-blur-sm text-white font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-lg animate-pulse-glow border border-white/20"
        >
          Bắt đầu 🧧
        </button>
      </main>
    </div>
  );
};

export default StartScreen;