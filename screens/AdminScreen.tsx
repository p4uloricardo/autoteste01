import React, { useState } from 'react';
import { Product } from '../types';
import { Button } from '../components/Button';
import { Save, LogOut, Edit2 } from 'lucide-react';

interface AdminScreenProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onExit: () => void;
}

const AdminScreen: React.FC<AdminScreenProps> = ({ products, onUpdateProduct, onExit }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditForm({ ...product });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = () => {
    if (editingId && editForm.id) {
      onUpdateProduct(editForm as Product);
      setEditingId(null);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-900 text-white overflow-hidden">
      <header className="p-6 bg-gray-800 border-b border-gray-700 flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-3">
            <span className="bg-rocket-red text-xs px-2 py-1 rounded uppercase">Admin</span>
            Configuração de Cardápio
        </h2>
        <Button variant="danger" onClick={onExit} className="!py-2 !px-4 text-sm">
            <LogOut className="w-4 h-4" /> Sair
        </Button>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 gap-4">
            {products.map(product => (
                <div key={product.id} className="bg-gray-800 rounded-lg p-4 border border-gray-700 flex gap-4 items-start">
                    {/* Image Preview */}
                    <div className="w-24 h-24 bg-gray-700 rounded-md overflow-hidden shrink-0">
                        <img src={product.image} alt="" className="w-full h-full object-cover" />
                    </div>

                    {editingId === product.id ? (
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Nome</label>
                                <input 
                                    className="w-full bg-gray-700 border border-gray-600 rounded p-2"
                                    value={editForm.name || ''}
                                    onChange={e => setEditForm({...editForm, name: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs text-gray-400 mb-1">Preço Base (R$)</label>
                                <input 
                                    type="number"
                                    step="0.10"
                                    className="w-full bg-gray-700 border border-gray-600 rounded p-2"
                                    value={editForm.basePrice || 0}
                                    onChange={e => setEditForm({...editForm, basePrice: parseFloat(e.target.value)})}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs text-gray-400 mb-1">Descrição</label>
                                <input 
                                    className="w-full bg-gray-700 border border-gray-600 rounded p-2"
                                    value={editForm.description || ''}
                                    onChange={e => setEditForm({...editForm, description: e.target.value})}
                                />
                            </div>
                             <div className="md:col-span-2">
                                <label className="block text-xs text-gray-400 mb-1">URL da Imagem</label>
                                <input 
                                    className="w-full bg-gray-700 border border-gray-600 rounded p-2 text-sm"
                                    value={editForm.image || ''}
                                    onChange={e => setEditForm({...editForm, image: e.target.value})}
                                />
                            </div>
                            
                            <div className="md:col-span-2 flex justify-end gap-2 mt-2">
                                <button onClick={cancelEdit} className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500">Cancelar</button>
                                <button onClick={saveEdit} className="px-4 py-2 bg-green-600 rounded hover:bg-green-500 flex items-center gap-2 font-bold">
                                    <Save className="w-4 h-4" /> Salvar
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 flex justify-between items-center">
                            <div>
                                <h3 className="font-bold text-lg text-rocket-yellow">{product.name}</h3>
                                <p className="text-sm text-gray-400">{product.description}</p>
                                <p className="font-mono mt-2 text-green-400">R$ {product.basePrice.toFixed(2)}</p>
                            </div>
                            <button 
                                onClick={() => startEdit(product)}
                                className="p-3 bg-rocket-blue/20 text-rocket-blue rounded-full hover:bg-rocket-blue hover:text-white transition-colors"
                            >
                                <Edit2 className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default AdminScreen;