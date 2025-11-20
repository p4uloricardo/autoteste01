import React, { useState, useEffect, useCallback } from 'react';
import { AppScreen, OrderType, Product, CartItem } from './types';
import { INITIAL_PRODUCTS } from './constants';
import { Settings, Rocket } from 'lucide-react';

// Screen Imports (Simulated by rendering inline logic to keep file count manageable but organized)
import StartScreen from './screens/StartScreen';
import OrderTypeScreen from './screens/OrderTypeScreen';
import MenuScreen from './screens/MenuScreen';
import PaymentScreen from './screens/PaymentScreen';
import SuccessScreen from './screens/SuccessScreen';
import AdminScreen from './screens/AdminScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.START);
  const [orderType, setOrderType] = useState<OrderType>(OrderType.UNSELECTED);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderNumber, setOrderNumber] = useState<number>(1);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  // Kiosk Timeout Logic (Optional: Reset if idle for too long, not implemented to avoid complexity in prompt)

  const handleStartOrder = () => {
    setCurrentScreen(AppScreen.ORDER_TYPE);
  };

  const handleSelectOrderType = (type: OrderType) => {
    setOrderType(type);
    setCurrentScreen(AppScreen.MENU);
  };

  const handleAddToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
  };

  const handleRemoveFromCart = (uniqueId: string) => {
    setCart((prev) => prev.filter((item) => item.uniqueId !== uniqueId));
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCurrentScreen(AppScreen.PAYMENT);
  };

  const handlePaymentSuccess = () => {
    // Calculate next order number 1-99
    const nextOrder = (orderNumber % 99) + 1;
    setCurrentScreen(AppScreen.SUCCESS);
    // Determine the order number to display for THIS order (before incrementing for next)
    // Note: In a real app we'd save the order. Here we just show current.
  };

  const handleFinish = useCallback(() => {
    // Reset everything
    setOrderNumber((prev) => (prev % 99) + 1);
    setCart([]);
    setOrderType(OrderType.UNSELECTED);
    setCurrentScreen(AppScreen.START);
  }, []);

  // Admin Logic
  const handleAdminClick = () => {
    setIsAdminModalOpen(true);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUsername === 'rocketsadm' && adminPassword === '3787') {
      setCurrentScreen(AppScreen.ADMIN);
      setIsAdminModalOpen(false);
      setAdminUsername('');
      setAdminPassword('');
    } else {
      alert('Credenciais inválidas');
    }
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  return (
    <div className="min-h-screen w-full bg-rocket-dark relative flex flex-col overflow-hidden">
      {/* Global Header (Hidden on Start Screen) */}
      {currentScreen !== AppScreen.START && currentScreen !== AppScreen.ADMIN && (
         <header className="bg-rocket-dark/90 backdrop-blur-sm p-6 flex justify-between items-center border-b border-rocket-blue/30 z-10 sticky top-0">
           <div className="flex items-center gap-3">
             <div className="p-2 bg-rocket-red rounded-full">
                <Rocket className="text-white w-6 h-6" />
             </div>
             <h1 className="text-2xl font-bold text-white tracking-wide">ROCKETS PIZZA</h1>
           </div>
           {currentScreen !== AppScreen.SUCCESS && (
              <button 
                onClick={() => setCurrentScreen(AppScreen.START)}
                className="text-rocket-blue hover:text-white transition-colors"
              >
                Cancelar
              </button>
           )}
         </header>
      )}

      {/* Screen Router */}
      <main className="flex-1 relative">
        {currentScreen === AppScreen.START && (
          <StartScreen onStart={handleStartOrder} />
        )}

        {currentScreen === AppScreen.ORDER_TYPE && (
          <OrderTypeScreen onSelect={handleSelectOrderType} />
        )}

        {currentScreen === AppScreen.MENU && (
          <MenuScreen 
            products={products} 
            cart={cart}
            orderType={orderType}
            onAddToCart={handleAddToCart}
            onRemoveFromCart={handleRemoveFromCart}
            onCheckout={handleCheckout}
            onBack={() => setCurrentScreen(AppScreen.ORDER_TYPE)}
          />
        )}

        {currentScreen === AppScreen.PAYMENT && (
          <PaymentScreen 
            total={cart.reduce((acc, item) => acc + item.totalPrice, 0)}
            onSuccess={handlePaymentSuccess}
            onBack={() => setCurrentScreen(AppScreen.MENU)}
          />
        )}

        {currentScreen === AppScreen.SUCCESS && (
          <SuccessScreen 
            orderNumber={orderNumber} 
            onReset={handleFinish} 
          />
        )}

        {currentScreen === AppScreen.ADMIN && (
          <AdminScreen 
            products={products}
            onUpdateProduct={handleUpdateProduct}
            onExit={() => setCurrentScreen(AppScreen.START)}
          />
        )}
      </main>

      {/* Hidden Admin Trigger */}
      <button 
        onClick={handleAdminClick}
        className="fixed top-4 right-4 p-2 opacity-0 hover:opacity-20 transition-opacity z-50"
        title="Admin"
      >
        <Settings className="text-white w-6 h-6" />
      </button>

      {/* Admin Login Modal */}
      {isAdminModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-rocket-dark border border-rocket-blue/30 p-8 rounded-2xl max-w-md w-full shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-white">Acesso Restrito</h2>
            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-sm text-rocket-blue mb-1">Usuário</label>
                <input 
                  type="text"
                  value={adminUsername}
                  onChange={e => setAdminUsername(e.target.value)}
                  className="w-full bg-rocket-dark/50 border border-rocket-blue/50 rounded-lg p-3 text-white focus:outline-none focus:border-rocket-red"
                  autoFocus
                />
              </div>
              <div>
                <label className="block text-sm text-rocket-blue mb-1">Senha</label>
                <input 
                  type="password"
                  value={adminPassword}
                  onChange={e => setAdminPassword(e.target.value)}
                  className="w-full bg-rocket-dark/50 border border-rocket-blue/50 rounded-lg p-3 text-white focus:outline-none focus:border-rocket-red"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsAdminModalOpen(false)}
                  className="flex-1 py-3 bg-gray-700 rounded-lg font-bold text-gray-300"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-rocket-red rounded-lg font-bold text-white"
                >
                  Entrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;