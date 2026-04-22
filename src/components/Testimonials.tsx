import { Star, Quote } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Dog Owner',
      content: 'PetCare Pro saved my golden retriever Max when he was seriously ill. Their emergency care was exceptional, and the follow-up support was outstanding. I cannot recommend them enough!',
      rating: 5,
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg'
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Zoo Veterinarian',
      content: 'As a zoo veterinarian, I rely on PetCare Pro for specialized care for our exotic animals. Their expertise in wildlife medicine is unparalleled, and their team is always professional and responsive.',
      rating: 5,
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Horse Owner',
      content: 'The equestrian services at PetCare Pro are top-notch. They helped my thoroughbred recover from a serious injury with their advanced rehabilitation techniques. My horse is back to competing!',
      rating: 5,
      image: 'https://images.pexels.com/photos/159304/network-earth-animals-159304.jpeg'
    },
    {
      name: 'James Wilson',
      role: 'Cat Owner',
      content: 'I was worried about my elderly cat, but PetCare Pros geriatric care program gave me peace of mind. Their compassionate approach and attention to detail made all the difference.',
      rating: 5,
      image: 'https://images.pexels.com/photos/208984/pexels-photo-208984.jpeg'
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-6 py-2 bg-emerald-50 rounded-full">
            <span className="text-sm font-semibold text-emerald-700 tracking-wide">
              TESTIMONIALS
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Do not just take our word for it. Here is what pet owners, veterinarians,
            and animal care professionals have to say about our services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border border-slate-100"
            >
              <div className="flex items-center gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <Quote className="w-8 h-8 text-teal-500 mb-4" />

              <p className="text-slate-600 mb-6 leading-relaxed text-lg">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-slate-800">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Join Thousands of Happy Pet Owners</h3>
            <p className="text-lg mb-6 opacity-90">
              Ready to give your animals the care they deserve? Contact us today for a consultation.
            </p>
            <button className="bg-white text-teal-600 px-8 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
