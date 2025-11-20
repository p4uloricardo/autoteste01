import React from 'react';
import { Rocket } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div 
      className="h-full flex flex-col items-center justify-center text-center p-8 cursor-pointer"
      onClick={onStart}
    >
      <div className="animate-float mb-12 relative">
        <div className="absolute inset-0 bg-rocket-red/20 blur-3xl rounded-full"></div>
        <Rocket className="w-48 h-48 text-rocket-red relative z-10" />
      </div>
      
      <h1 className="text-6xl font-extrabold text-white mb-4 tracking-tighter uppercase">
        Rockets <span className="text-rocket-red">Pizzas</span>
      </h1>
      <h2 className="text-3xl font-light text-rocket-yellow mb-16 tracking-widest">
        CONE
      </h2>

      <div className="animate-pulse">
        <p className="text-2xl font-semibold text-white bg-rocket-blue/30 px-8 py-4 rounded-full border border-rocket-blue/50 backdrop-blur-md">
          Toque para começar
        </p>
      </div>
    </div>
  );
};

export default StartScreen;