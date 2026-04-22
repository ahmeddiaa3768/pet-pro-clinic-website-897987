import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="relative h-screen overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-[800px] h-[800px] rounded-full bg-gradient-to-br from-emerald-400/30 to-teal-500/30 blur-3xl transition-transform duration-300 ease-out"
          style={{
            top: '10%',
            left: '5%',
            transform: `translate(${mousePosition.x * 30}px, ${mousePosition.y * 30}px) translateY(${scrollY * 0.5}px)`,
          }}
        />
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-cyan-400/30 to-blue-500/30 blur-3xl transition-transform duration-500 ease-out"
          style={{
            bottom: '10%',
            right: '10%',
            transform: `translate(${-mousePosition.x * 40}px, ${-mousePosition.y * 40}px) translateY(${scrollY * 0.3}px)`,
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-br from-teal-300/20 to-emerald-400/20 blur-2xl transition-transform duration-700 ease-out"
          style={{
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <div
          className="transform transition-all duration-1000 ease-out"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            opacity: Math.max(0, 1 - scrollY / 400),
          }}
        >
          <div className="inline-block mb-6 px-6 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-teal-200/50">
            <span className="text-sm font-semibold text-teal-700 tracking-wide">
              Premium Animal Care Solutions
            </span>
          </div>

          <h1 className="text-7xl md:text-8xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-emerald-700 via-teal-600 to-cyan-700 leading-tight">
            Animal Health
            <br />
            <span className="text-6xl md:text-7xl">& Wellness</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-700 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            Comprehensive care for your beloved companions. From veterinary services
            to premium supplies, we're your trusted partner in animal wellness.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
              <span className="flex items-center gap-2">
                Explore Services
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </button>
            <button className="px-8 py-4 bg-white/90 backdrop-blur-sm text-teal-700 rounded-xl font-semibold shadow-lg hover:shadow-xl border border-teal-200 transform hover:-translate-y-1 transition-all duration-300">
              Contact Us
            </button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
              <div className="text-4xl font-bold text-emerald-700 mb-2">500+</div>
              <div className="text-sm text-slate-600 font-medium">Happy Pets</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
              <div className="text-4xl font-bold text-teal-700 mb-2">50+</div>
              <div className="text-sm text-slate-600 font-medium">Expert Vets</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
              <div className="text-4xl font-bold text-cyan-700 mb-2">24/7</div>
              <div className="text-sm text-slate-600 font-medium">Support</div>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
          style={{ opacity: Math.max(0, 1 - scrollY / 200) }}
        >
          <ChevronDown className="w-8 h-8 text-teal-600" />
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent pointer-events-none" />
    </div>
  );
};
