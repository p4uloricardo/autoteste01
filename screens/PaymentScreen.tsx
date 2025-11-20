import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { CreditCard, Banknote, QrCode, CheckCircle, Loader2 } from 'lucide-react';

interface PaymentScreenProps {
  total: number;
  onSuccess: () => void;
  onBack: () => void;
}

const PaymentScreen: React.FC<PaymentScreenProps> = ({ total, onSuccess, onBack }) => {
  const [method, setMethod] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const handlePayment = (selectedMethod: string) => {
    setMethod(selectedMethod);
    setProcessing(true);

    // Simulate API delay
    setTimeout(() => {
        setProcessing(false);
        onSuccess();
    }, 3000);
  };

  if (processing) {
    return (
        <div className="h-full flex flex-col items-center justify-center p-8">
            <Loader2 className="w-24 h-24 text-rocket-yellow animate-spin mb-8" />
            <h2 className="text-3xl font-bold text-white mb-2">Processando Pagamento...</h2>
            <p className="text-gray-400">Aguarde um momento, estamos confirmando com o operador.</p>
        </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 max-w-4xl mx-auto w-full">
      <h2 className="text-4xl font-bold text-white mb-4">Pagamento</h2>
      <p className="text-xl text-gray-300 mb-12">Valor Total: <span className="font-bold text-rocket-yellow text-2xl">R$ {total.toFixed(2)}</span></p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
        <button 
            onClick={() => handlePayment('credit')}
            className="h-48 bg-white/5 border-2 border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-white/10 hover:border-rocket-blue transition-all group"
        >
            <CreditCard className="w-12 h-12 text-rocket-blue group-hover:scale-110 transition-transform" />
            <span className="font-bold text-lg">Cartão Crédito/Débito</span>
        </button>
        
        <button 
            onClick={() => handlePayment('pix')}
            className="h-48 bg-white/5 border-2 border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-white/10 hover:border-rocket-blue transition-all group"
        >
            <QrCode className="w-12 h-12 text-rocket-blue group-hover:scale-110 transition-transform" />
            <span className="font-bold text-lg">PIX</span>
        </button>

        <button 
            onClick={() => handlePayment('cash')}
            className="h-48 bg-white/5 border-2 border-white/10 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-white/10 hover:border-rocket-blue transition-all group"
        >
            <Banknote className="w-12 h-12 text-rocket-blue group-hover:scale-110 transition-transform" />
            <span className="font-bold text-lg">Dinheiro (Balcão)</span>
        </button>
      </div>

      <Button variant="outline" onClick={onBack} className="w-full max-w-sm">
        Voltar e Alterar Pedido
      </Button>
    </div>
  );
};

export default PaymentScreen;