// src/pages/ProductDetail.js
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Truck, Shield, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
          <Link to="/products" className="text-orange-500 hover:underline">
            Voltar para produtos
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/cart');
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Botão Voltar */}
        <Link 
          to="/products"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar para produtos</span>
        </Link>

        {/* Conteúdo Principal */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            
            {/* Imagem */}
            <div className="relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-96 object-cover rounded-2xl"
              />
              {product.stock < 10 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                  Últimas {product.stock} unidades!
                </span>
              )}
            </div>

            {/* Informações */}
            <div className="flex flex-col">
              
              {/* Categoria */}
              <span className="text-sm font-semibold text-orange-500 uppercase tracking-wide mb-2">
                {product.category}
              </span>

              {/* Nome */}
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-3 text-gray-600">
                  {product.rating} (250 avaliações)
                </span>
              </div>

              {/* Preço */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-orange-500">
                  R$ {product.price.toFixed(2)}
                </span>
                <p className="text-sm text-gray-500 mt-1">
                  ou 3x de R$ {(product.price / 3).toFixed(2)} sem juros
                </p>
              </div>

              {/* Descrição */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Quantidade */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Quantidade:
                </label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border-2 border-gray-200 rounded-xl">
                    <button 
                      onClick={decrementQuantity}
                      className="px-4 py-2 hover:bg-gray-100 transition"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <span className="px-6 py-2 font-bold text-lg">
                      {quantity}
                    </span>
                    <button 
                      onClick={incrementQuantity}
                      className="px-4 py-2 hover:bg-gray-100 transition"
                      disabled={quantity >= product.stock}
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.stock} disponíveis
                  </span>
                </div>
              </div>

              {/* Botões */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transition flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Adicionar ao Carrinho</span>
                </button>
                <button className="p-4 border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition">
                  <Heart className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {/* Benefícios */}
              <div className="space-y-3 border-t pt-6">
                <div className="flex items-center space-x-3">
                  <Truck className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-gray-600">
                    Frete grátis acima de R$ 199
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-orange-500" />
                  <span className="text-sm text-gray-600">
                    Garantia de 30 dias
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Produtos Relacionados */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-6">
              Produtos <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">Relacionados</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <Link 
                  key={p.id}
                  to={`/product/${p.id}`}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition"
                >
                  <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{p.name}</h3>
                    <span className="text-xl font-bold text-orange-500">
                      R$ {p.price.toFixed(2)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;