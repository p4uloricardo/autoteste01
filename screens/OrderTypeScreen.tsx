import React from 'react';
import { OrderType } from '../types';
import { Utensils, ShoppingBag } from 'lucide-react';

interface OrderTypeScreenProps {
  onSelect: (type: OrderType) => void;
}

const OrderTypeScreen: React.FC<OrderTypeScreenProps> = ({ onSelect }) => {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      <h2 className="text-4xl font-bold text-white mb-12 text-center">Como deseja seu pedido?</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <button 
          onClick={() => onSelect(OrderType.EAT_IN)}
          className="group relative h-80 bg-gradient-to-br from-rocket-blue to-rocket-dark border-2 border-rocket-blue/50 rounded-3xl flex flex-col items-center justify-center gap-6 hover:scale-105 hover:border-rocket-yellow transition-all duration-300 shadow-xl"
        >
          <div className="p-6 bg-white/10 rounded-full group-hover:bg-rocket-yellow group-hover:text-rocket-dark transition-colors duration-300">
            <Utensils className="w-20 h-20" />
          </div>
          <span className="text-3xl font-bold text-white group-hover:text-rocket-yellow">COMER AQUI</span>
        </button>

        <button 
          onClick={() => onSelect(OrderType.TAKE_OUT)}
          className="group relative h-80 bg-gradient-to-br from-rocket-red/80 to-rocket-dark border-2 border-rocket-red/50 rounded-3xl flex flex-col items-center justify-center gap-6 hover:scale-105 hover:border-white transition-all duration-300 shadow-xl"
        >
          <div className="p-6 bg-white/10 rounded-full group-hover:bg-white group-hover:text-rocket-red transition-colors duration-300">
            <ShoppingBag className="w-20 h-20" />
          </div>
          <span className="text-3xl font-bold text-white">PARA VIAGEM</span>
        </button>
      </div>
    </div>
  );
};

export default OrderTypeScreen;