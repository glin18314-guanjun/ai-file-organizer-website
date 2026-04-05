import { Star } from 'lucide-react';

interface TestimonialsProps {
  t: any;
  config: any;
}

export default function Testimonials({ t, config }: TestimonialsProps) {
  const testimonials = [
    {
      name: t.testimonials.user1,
      text: t.testimonials.testimonial1,
    },
    {
      name: t.testimonials.user2,
      text: t.testimonials.testimonial2,
    },
    {
      name: t.testimonials.user3,
      text: t.testimonials.testimonial3,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">用戶評價</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`${config.card} p-8 rounded-xl`}>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 italic">"{testimonial.text}"</p>
              <p className="font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
