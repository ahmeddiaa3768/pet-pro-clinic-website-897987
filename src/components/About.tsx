import { Award, Users, Clock, Shield } from 'lucide-react';

export const About = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-6 py-2 bg-teal-50 rounded-full">
            <span className="text-sm font-semibold text-teal-700 tracking-wide">
              ABOUT US
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            Caring for Animals Since 2010
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            With over a decade of experience, we've been dedicated to providing
            exceptional animal care services and building lasting relationships
            with pet owners and animal facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-slate-800 mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              To provide comprehensive, compassionate care for all animals while
              educating and supporting pet owners in their journey toward better
              animal health and wellness.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              We believe every animal deserves the highest quality care, and we're
              committed to making that care accessible, affordable, and effective
              for all our clients.
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-3xl p-8 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-700 mb-2">10+</div>
                  <div className="text-sm text-slate-600 font-medium">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-teal-700 mb-2">50K+</div>
                  <div className="text-sm text-slate-600 font-medium">Animals Cared For</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-cyan-700 mb-2">98%</div>
                  <div className="text-sm text-slate-600 font-medium">Satisfaction Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-emerald-700 mb-2">24/7</div>
                  <div className="text-sm text-slate-600 font-medium">Emergency Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Certified Experts</h3>
            <p className="text-slate-600">
              Our team consists of board-certified veterinarians and animal care specialists.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Dedicated Team</h3>
            <p className="text-slate-600">
              Over 50 passionate professionals working together to provide exceptional care.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">24/7 Availability</h3>
            <p className="text-slate-600">
              Round-the-clock emergency services and support for all your animal care needs.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Quality Guarantee</h3>
            <p className="text-slate-600">
              We stand behind our services with a satisfaction guarantee on all treatments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
