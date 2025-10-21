// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Truck, CreditCard, Headphones, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-blue-50">
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            
            {/* Texto */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Tudo que seu{' '}
                <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                  Pet precisa
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Produtos de qualidade premium para o bem-estar e felicidade do seu melhor amigo 🐾
              </p>
              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/products"
                  className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition inline-flex items-center space-x-2"
                >
                  <span>Ver Produtos</span>
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <button className="border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-orange-50 transition">
                  Saber Mais
                </button>
              </div>
            </div>

            {/* Imagem */}
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&h=600&fit=crop" 
                alt="Happy pets" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white fill-current" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-800">5.000+</p>
                    <p className="text-sm text-gray-600">Clientes Felizes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Características */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Entrega Rápida</h3>
              <p className="text-gray-600 text-sm">Receba em até 48h</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Pagamento Seguro</h3>
              <p className="text-gray-600 text-sm">Várias formas de pagamento</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="font-bold text-lg mb-2">Suporte 24/7</h3>
              <p className="text-gray-600 text-sm">Estamos sempre disponíveis</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-500 fill-current" />
              </div>
              <h3 className="font-bold text-lg mb-2">Qualidade Premium</h3>
              <p className="text-gray-600 text-sm">Produtos selecionados</p>
            </div>

          </div>
        </div>
      </section>

      {/* Produtos em Destaque */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Produtos em <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">Destaque</span>
            </h2>
            <p className="text-gray-600">Os mais vendidos e amados pelos pets</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/products"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition"
            >
              <span>Ver Todos os Produtos</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Banner Promocional */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-4">
              Cadastre-se e ganhe 10% OFF
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Na sua primeira compra + frete grátis acima de R$ 199
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Seu melhor e-mail"
                className="w-full px-6 py-4 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-orange-500 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition whitespace-nowrap">
                Cadastrar
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;