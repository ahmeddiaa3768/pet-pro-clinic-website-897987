import { useEffect, useState } from 'react';
import { supabase, type Product } from '../lib/supabase';
import { Star, ShoppingCart, Heart } from 'lucide-react';

export const FeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('featured', true)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching products:', error);
        return;
      }

      if (data && data.length > 0) {
        setProducts(data);
      }
    } catch (err) {
      console.error('Exception fetching products:', err);
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-6 py-2 bg-emerald-50 rounded-full">
            <span className="text-sm font-semibold text-emerald-700 tracking-wide">
              FEATURED
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Premium Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover our most popular and highly-rated services designed
            to keep your animals healthy and happy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`
                  relative bg-white rounded-3xl overflow-hidden shadow-xl
                  transition-all duration-500
                  ${hoveredId === product.id ? 'transform -translate-y-3 shadow-2xl' : ''}
                `}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className={`
                      w-full h-full object-cover transition-transform duration-700
                      ${hoveredId === product.id ? 'scale-110' : 'scale-100'}
                    `}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute top-4 right-4 flex gap-2">
                    <button className="p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg">
                      <Heart className="w-5 h-5 text-slate-700" />
                    </button>
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-amber-400 fill-amber-400"
                      />
                    ))}
                    <span className="ml-2 text-sm text-white font-semibold">5.0</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-3">
                    {product.name}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Starting at</div>
                      <div className="text-3xl font-bold text-teal-600">
                        ${product.price}
                      </div>
                    </div>
                    <button
                      className={`
                        flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600
                        text-white rounded-xl font-semibold shadow-lg
                        transition-all duration-300
                        ${hoveredId === product.id ? 'scale-105 shadow-xl' : ''}
                      `}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Book Now
                    </button>
                  </div>

                  {product.in_stock && (
                    <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 font-medium">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                      Available Now
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-slate-800 text-white rounded-xl font-semibold shadow-lg hover:bg-slate-900 transform hover:-translate-y-1 transition-all duration-300">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
};
