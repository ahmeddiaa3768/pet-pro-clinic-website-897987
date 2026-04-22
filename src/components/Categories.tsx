import { useEffect, useState } from 'react';
import { supabase, type Category } from '../lib/supabase';
import * as Icons from 'lucide-react';

export const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching categories:', error);
        return;
      }

      if (data && data.length > 0) {
        setCategories(data);
      }
    } catch (err) {
      console.error('Exception fetching categories:', err);
    }
  };

  const getIcon = (iconName: string) => {
    const IconComponent = Icons[iconName as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
    return IconComponent ? <IconComponent className="w-8 h-8" /> : <Icons.Package className="w-8 h-8" />;
  };

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-6 py-2 bg-teal-50 rounded-full">
            <span className="text-sm font-semibold text-teal-700 tracking-wide">
              OUR SERVICES
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Complete Care Solutions
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Explore our comprehensive range of professional animal care services
            and premium products tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group relative"
              onMouseEnter={() => setHoveredId(category.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div
                className={`
                  relative h-full bg-gradient-to-br from-white to-slate-50 rounded-3xl p-8
                  border-2 border-slate-200 shadow-lg transition-all duration-500
                  ${hoveredId === category.id ? 'transform -translate-y-2 shadow-2xl border-teal-300' : ''}
                `}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: hoveredId === category.id
                    ? 'perspective(1000px) rotateX(2deg) rotateY(-2deg) scale(1.02)'
                    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
                }}
              >
                <div
                  className={`
                    absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-500/10 to-emerald-500/10
                    opacity-0 transition-opacity duration-500
                    ${hoveredId === category.id ? 'opacity-100' : ''}
                  `}
                />

                <div className="relative z-10">
                  <div
                    className={`
                      w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl
                      flex items-center justify-center mb-6 shadow-lg transition-all duration-500
                      ${hoveredId === category.id ? 'scale-110 rotate-6' : ''}
                    `}
                  >
                    <div className="text-white">
                      {getIcon(category.icon)}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-800 mb-3">
                    {category.name}
                  </h3>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  <button
                    className={`
                      flex items-center gap-2 text-teal-600 font-semibold
                      transition-all duration-300
                      ${hoveredId === category.id ? 'gap-3' : ''}
                    `}
                  >
                    Explore More
                    <span className="text-xl">→</span>
                  </button>
                </div>

                <div
                  className={`
                    absolute inset-0 rounded-3xl bg-gradient-to-br from-teal-400/5 to-emerald-400/5
                    blur-xl transition-opacity duration-500 -z-10
                    ${hoveredId === category.id ? 'opacity-100' : 'opacity-0'}
                  `}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
