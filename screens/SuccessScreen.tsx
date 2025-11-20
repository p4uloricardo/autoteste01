import React, { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface SuccessScreenProps {
  orderNumber: number;
  onReset: () => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ orderNumber, onReset }) => {
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    if (countdown === 0) {
      onReset();
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, onReset]);

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Confetti/Background Decoration */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      
      <div className="z-10 flex flex-col items-center animate-float">
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-8 shadow-lg shadow-green-500/30">
            <CheckCircle className="w-12 h-12 text-white" />
        </div>

        <h2 className="text-5xl font-bold text-white mb-4">Pedido Confirmado!</h2>
        <p className="text-xl text-gray-300 mb-12">Aguarde sua senha ser chamada no painel.</p>

        <div className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-md mb-12">
            <span className="block text-sm uppercase tracking-widest text-gray-400 mb-2">Sua Senha</span>
            <span className="text-8xl font-black text-rocket-yellow tabular-nums">
                {orderNumber.toString().padStart(2, '0')}
            </span>
        </div>

        <div className="w-64">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
                <span>Retornando ao início em</span>
                <span>{countdown}s</span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-rocket-red transition-all duration-1000 ease-linear"
                    style={{ width: `${(countdown / 10) * 100}%` }}
                ></div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessScreen;