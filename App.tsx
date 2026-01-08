
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import { CartProvider } from './context/CartContext';
import { Product } from './types';
import { Instagram, Twitter, Facebook, ArrowRight, Github } from 'lucide-react';

const Footer = () => (
  <footer className="bg-slate-950 text-white pt-40 pb-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-32">
        <div className="space-y-12">
          <div className="flex items-center">
            <span className="text-4xl font-serif font-black tracking-tighter">MUCHHARO</span>
            <div className="w-3 h-3 rounded-full bg-amber-600 ml-2 mt-6 animate-pulse shadow-[0_0_15px_rgba(217,119,6,0.6)]"></div>
          </div>
          <p className="text-slate-400 leading-relaxed text-xl font-light">
            Curating the 2026 legacy. We define bold luxury through neural innovation and timeless craftsmanship.
          </p>
          <div className="flex space-x-8">
            {[Instagram, Twitter, Facebook, Github].map((Icon, i) => (
              <a key={i} href="#" className="p-5 bg-white/5 rounded-full hover:bg-amber-600 hover:text-white transition-all text-slate-400 hover:scale-125 border border-white/5">
                <Icon className="w-7 h-7" />
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-600 mb-12">Sectors</h4>
          <ul className="space-y-8 text-slate-400 text-sm font-medium">
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Neural Tech</li>
            <br/>
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Sustainable Couture</li>
            <br/>
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Ecosystem Units</li>
            <br/>
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Bio-Aesthetics</li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.5em] text-amber-600 mb-12">Governance</h4>
          <ul className="space-y-8 text-slate-400 text-sm font-medium">
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Provenance Hash</li>
            <br/>
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Ethical AI Protocol</li>
            <br/>
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Quantum Logistics</li>
            <br/>
            <li className="hover:text-white cursor-pointer transition-all hover:translate-x-3 inline-block">Archive Access</li>
          </ul>
        </div>

        <div className="bg-white/5 p-12 rounded-[4rem] border border-white/5 shadow-inner">
          <h4 className="text-2xl font-serif font-black mb-8">The Archive</h4>
          <p className="text-slate-400 text-base mb-10 font-light">Secure your node in our exclusive 2026 collective drops.</p>
          <div className="space-y-8">
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Neural Identifier"
                className="w-full bg-slate-900 border border-slate-800 p-6 rounded-3xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-600 transition-all text-white"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-600 group-hover:scale-125 transition-transform">
                <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            <button className="w-full bg-amber-600 text-white py-6 rounded-3xl text-xs font-black uppercase tracking-[0.3em] hover:bg-white hover:text-slate-950 transition-all shadow-[0_20px_40px_rgba(217,119,6,0.3)]">
              Establish Link
            </button>
          </div>
        </div>
      </div>
      
      <div className="pt-20 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-12">
        <div className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">
          &copy; 2026 MUCHHARO ARCHIVE. DEPLOYED ON QUANTUM NODES.
        </div>
        
        <div className="flex items-center gap-5 px-12 py-6 bg-white/5 rounded-full border border-white/10 shadow-2xl group cursor-default">
          <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400 group-hover:text-amber-500 transition-colors">Architected by</span>
          <span className="text-[12px] font-black uppercase tracking-[0.4em] text-white group-hover:text-amber-500 transition-colors">Muhammad Juman</span>
        </div>
        
        <div className="flex gap-12 text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">
          <span className="hover:text-amber-600 cursor-pointer transition-colors">Quantum Privacy</span>
          <span className="hover:text-amber-600 cursor-pointer transition-colors">Biometric Security</span>
          <span className="hover:text-amber-600 cursor-pointer transition-colors">Protocols</span>
        </div>
      </div>
    </div>
  </footer>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const navigateToProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('details');
    window.scrollTo(0, 0);
  };

  const navigateToPage = (page: string) => {
    setCurrentPage(page);
    setSelectedProduct(null);
    window.scrollTo(0, 0);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-50 selection:bg-amber-600 selection:text-white">
        <Navbar 
          onCartClick={() => setIsCartOpen(true)} 
          onNavigate={navigateToPage}
        />
        
        <main className="animate-fade-in pt-0">
          {currentPage === 'home' && (
            <Home 
              onShopNow={() => navigateToPage('shop')} 
              onViewProduct={navigateToProduct}
            />
          )}
          {currentPage === 'shop' && (
            <Shop onViewProduct={navigateToProduct} />
          )}
          {currentPage === 'details' && selectedProduct && (
            <ProductDetails 
              product={selectedProduct} 
              onBack={() => navigateToPage('shop')}
            />
          )}
          {currentPage === 'checkout' && (
            <Checkout onSuccess={() => navigateToPage('home')} />
          )}
        </main>

        <Footer />

        <CartDrawer 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => {
            setIsCartOpen(false);
            navigateToPage('checkout');
          }}
        />
      </div>
    </CartProvider>
  );
};

export default App;
