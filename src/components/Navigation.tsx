import { Heart, Menu, Phone, Search, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <Heart className="w-7 h-7 text-white fill-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-slate-800">PetCare Pro</div>
              <div className="text-xs text-slate-500">Animal Health & Wellness</div>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <a href="#" className="text-slate-700 hover:text-teal-600 font-medium transition-colors">
              Services
            </a>
            <a href="#" className="text-slate-700 hover:text-teal-600 font-medium transition-colors">
              Products
            </a>
            <a href="#" className="text-slate-700 hover:text-teal-600 font-medium transition-colors">
              About
            </a>
            <a href="#" className="text-slate-700 hover:text-teal-600 font-medium transition-colors">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <Search className="w-5 h-5 text-slate-600" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
              <ShoppingBag className="w-5 h-5 text-slate-600" />
            </button>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">Book Now</span>
            </button>
            <button
              className="lg:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-6 h-6 text-slate-600" />
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t pt-4">
            <div className="flex flex-col gap-3">
              <a href="#" className="text-slate-700 hover:text-teal-600 font-medium py-2 transition-colors">
                Services
              </a>
              <a href="#" className="text-slate-700 hover:text-teal-600 font-medium py-2 transition-colors">
                Products
              </a>
              <a href="#" className="text-slate-700 hover:text-teal-600 font-medium py-2 transition-colors">
                About
              </a>
              <a href="#" className="text-slate-700 hover:text-teal-600 font-medium py-2 transition-colors">
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
