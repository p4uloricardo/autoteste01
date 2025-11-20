import React, { useState, useMemo } from 'react';
import { Product, CartItem, OrderType } from '../types';
import { Button } from '../components/Button';
import { Plus, Minus, ShoppingCart, X, ChevronRight } from 'lucide-react';

interface MenuScreenProps {
  products: Product[];
  cart: CartItem[];
  orderType: OrderType;
  onAddToCart: (item: CartItem) => void;
  onRemoveFromCart: (id: string) => void;
  onCheckout: () => void;
  onBack: () => void;
}

interface ProductModalProps {
  product: Product;
  onClose: () => void;
  onConfirm: (item: CartItem) => void;
}

// Helper Modal Component
const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onConfirm }) => {
  const [size, setSize] = useState<'Pequeno' | 'Médio' | 'Grande'>('Médio');
  const [quantity, setQuantity] = useState(1);

  const sizePrices = {
    'Pequeno': 0.8, // 20% off
    'Médio': 1.0,
    'Grande': 1.2 // 20% more
  };

  const finalUnitPrice = product.basePrice * sizePrices[size];
  const totalPrice = finalUnitPrice * quantity;

  const handleConfirm = () => {
    onConfirm({
      uniqueId: Date.now().toString(),
      productId: product.id,
      name: product.name,
      size: size,
      quantity: quantity,
      unitPrice: finalUnitPrice,
      totalPrice: totalPrice,
      image: product.image
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-rocket-dark border border-rocket-blue/30 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[80vh]">
        <div className="w-full md:w-1/2 h-64 md:h-auto relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-rocket-dark to-transparent md:bg-gradient-to-r"></div>
        </div>
        
        <div className="w-full md:w-1/2 p-8 flex flex-col h-full overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-white">{product.name}</h2>
                <button onClick={onClose} className="p-2 bg-white/10 rounded-full hover:bg-white/20"><X className="w-5 h-5" /></button>
            </div>
            <p className="text-gray-300 mb-6 text-sm">{product.description}</p>

            <div className="mb-6">
                <h3 className="text-sm font-bold text-rocket-blue uppercase tracking-wider mb-3">Tamanho</h3>
                <div className="flex gap-2">
                    {(['Pequeno', 'Médio', 'Grande'] as const).map((s) => (
                        <button
                            key={s}
                            onClick={() => setSize(s)}
                            className={`flex-1 py-3 rounded-lg border-2 text-sm font-bold transition-all ${
                                size === s 
                                ? 'border-rocket-yellow bg-rocket-yellow/10 text-rocket-yellow' 
                                : 'border-gray-600 text-gray-400 hover:border-gray-400'
                            }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-sm font-bold text-rocket-blue uppercase tracking-wider mb-3">Quantidade</h3>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        className="p-3 bg-gray-700 rounded-xl hover:bg-gray-600 disabled:opacity-50"
                        disabled={quantity <= 1}
                    >
                        <Minus className="w-6 h-6" />
                    </button>
                    <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                    <button 
                        onClick={() => setQuantity(q => q + 1)}
                        className="p-3 bg-gray-700 rounded-xl hover:bg-gray-600"
                    >
                        <Plus className="w-6 h-6" />
                    </button>
                </div>
            </div>

            <div className="mt-auto">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-gray-400">Total</span>
                    <span className="text-3xl font-bold text-white">R$ {totalPrice.toFixed(2)}</span>
                </div>
                <Button fullWidth onClick={handleConfirm}>Adicionar ao Pedido</Button>
            </div>
        </div>
      </div>
    </div>
  );
};

const MenuScreen: React.FC<MenuScreenProps> = ({ 
  products, cart, orderType, onAddToCart, onRemoveFromCart, onCheckout, onBack 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'Salgada' | 'Doce' | 'Bebida'>('Salgada');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => 
    products.filter(p => p.category === selectedCategory), 
  [products, selectedCategory]);

  const cartTotal = cart.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <div className="h-full flex flex-col">
      {/* Category Tabs */}
      <div className="flex overflow-x-auto py-4 px-6 gap-4 border-b border-white/10 bg-rocket-dark/50">
        {(['Salgada', 'Doce', 'Bebida'] as const).map(cat => (
            <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-3 rounded-full text-lg font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat 
                    ? 'bg-white text-rocket-dark scale-105' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
            >
                {cat}
            </button>
        ))}
      </div>

      <div className="flex-1 flex overflow-hidden">
          {/* Product Grid */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
                {filteredProducts.map(product => (
                    <div 
                        key={product.id}
                        onClick={() => setSelectedProduct(product)}
                        className="bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-rocket-yellow/50 transition-all cursor-pointer group flex flex-col"
                    >
                        <div className="h-48 overflow-hidden relative">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                                <span className="font-bold text-xl text-white">R$ {product.basePrice.toFixed(2)}</span>
                                <div className="w-8 h-8 bg-rocket-yellow rounded-full flex items-center justify-center text-rocket-dark">
                                    <Plus className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                        <div className="p-4 flex-1">
                            <h3 className="font-bold text-lg mb-1 leading-tight">{product.name}</h3>
                            <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>

          {/* Sidebar Cart (Desktop) / Bottom Sheet (Mobile - handled via styling) */}
          <div className="w-96 bg-rocket-dark border-l border-white/10 flex flex-col shadow-2xl z-20">
             <div className="p-4 border-b border-white/10 bg-rocket-blue/10">
                <h3 className="font-bold flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5" />
                    Seu Pedido ({orderType})
                </h3>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-gray-500 opacity-50">
                        <ShoppingCart className="w-12 h-12 mb-2" />
                        <p>Carrinho vazio</p>
                    </div>
                ) : (
                    cart.map(item => (
                        <div key={item.uniqueId} className="bg-white/5 rounded-lg p-3 flex gap-3 relative group">
                            <img src={item.image} className="w-16 h-16 rounded-md object-cover" alt="" />
                            <div className="flex-1">
                                <div className="flex justify-between">
                                    <h4 className="font-bold text-sm line-clamp-1">{item.name}</h4>
                                    <span className="font-bold text-sm">R${item.totalPrice.toFixed(2)}</span>
                                </div>
                                <p className="text-xs text-gray-400">{item.size} • x{item.quantity}</p>
                            </div>
                            <button 
                                onClick={() => onRemoveFromCart(item.uniqueId)}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))
                )}
             </div>

             <div className="p-6 bg-white/5 border-t border-white/10">
                <div className="flex justify-between mb-4 text-xl font-bold">
                    <span>Total</span>
                    <span>R$ {cartTotal.toFixed(2)}</span>
                </div>
                <Button fullWidth variant="secondary" onClick={onCheckout} disabled={cart.length === 0}>
                    Finalizar Pedido <ChevronRight className="w-5 h-5" />
                </Button>
             </div>
          </div>
      </div>

      {selectedProduct && (
        <ProductModal 
            product={selectedProduct} 
            onClose={() => setSelectedProduct(null)}
            onConfirm={(item) => {
                onAddToCart(item);
                setSelectedProduct(null);
            }}
        />
      )}
    </div>
  );
};

export default MenuScreen;