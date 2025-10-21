// src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 block"
    >
      {/* Imagem */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        
        {/* Badge de Estoque */}
        {product.stock < 10 && (
          <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            Últimas unidades!
          </span>
        )}
        
        {/* Botão de Favorito */}
        <button 
          className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 transition"
          onClick={(e) => e.preventDefault()}
        >
          <Heart className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Informações */}
      <div className="p-6">
        {/* Categoria */}
        <span className="text-xs font-semibold text-orange-500 uppercase tracking-wide">
          {product.category}
        </span>
        
        {/* Nome */}
        <h3 className="text-lg font-bold text-gray-800 mt-2 mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) 
                    ? 'text-yellow-400 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {product.rating}
          </span>
        </div>

        {/* Descrição */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Preço e Botão */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-orange-500">
              R$ {product.price.toFixed(2)}
            </span>
            <p className="text-xs text-gray-500">
              Em estoque: {product.stock}
            </p>
          </div>
          
          <button
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-3 rounded-xl font-semibold hover:shadow-lg transition flex items-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Adicionar</span>
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;