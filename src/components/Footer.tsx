import { Heart, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-7 h-7 text-white fill-white" />
              </div>
              <div>
                <div className="text-xl font-bold text-white">PetCare Pro</div>
                <div className="text-xs text-slate-400">Animal Health & Wellness</div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Your trusted partner in comprehensive animal care. We provide premium services
              and products to keep your pets healthy and happy.
            </p>
            <div className="flex gap-3">
              <button className="p-2 bg-slate-800 hover:bg-teal-600 rounded-lg transition-colors">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="p-2 bg-slate-800 hover:bg-teal-600 rounded-lg transition-colors">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="p-2 bg-slate-800 hover:bg-teal-600 rounded-lg transition-colors">
                <Twitter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">About Us</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Products</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Testimonials</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Animal Health</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Parks & Zoos</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Cats & Dogs</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Horses & Riding</a>
              </li>
              <li>
                <a href="#" className="hover:text-teal-400 transition-colors">Pet Services</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-500 mt-1 flex-shrink-0" />
                <span>123 Pet Care Street, Animal City, AC 12345</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-teal-500 flex-shrink-0" />
                <span>info@petcarepro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 PetCare Pro. All rights reserved.
            </p>
            <p className="text-slate-400 text-sm">
              Designed and developed by Ahmed Diaa
              </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
