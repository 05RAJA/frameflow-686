import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const TestimonialCarousel = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const chevronLeftIcon = Icons?.['ChevronLeft'] || Icons.HelpCircle;
  const chevronRightIcon = Icons?.['ChevronRight'] || Icons.HelpCircle;
  const quoteIcon = Icons?.['Quote'] || Icons.HelpCircle;
  const starIcon = Icons?.['Star'] || Icons.HelpCircle;

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Homeowner",
      content: "Chennai Interiors transformed our home beyond our expectations. Their attention to detail and creative solutions made our space both beautiful and functional.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      role: "Business Owner",
      content: "The team delivered an exceptional office design that perfectly reflects our brand. Professional, timely, and exceeded all expectations.",
      rating: 5
    },
    {
      name: "Anita Reddy",
      role: "Restaurant Owner",
      content: "Our restaurant's ambiance has significantly improved customer experience. The design is both elegant and practical for our operations.",
      rating: 5
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-600">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        <div className="relative">
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 shadow-lg">
            <div className="flex justify-center mb-6">
              {quoteIcon && <quoteIcon size={40} className="text-blue-600" />}
            </div>
            
            <div className="text-center mb-6">
              <div className="flex justify-center mb-4">
                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                  starIcon && <starIcon key={i} size={20} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-lg text-slate-700 italic mb-6">
                "{testimonials[currentTestimonial].content}"
              </p>
              <div>
                <h4 className="font-semibold text-slate-800">{testimonials[currentTestimonial].name}</h4>
                <p className="text-slate-600">{testimonials[currentTestimonial].role}</p>
              </div>
            </div>

            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
            >
              {chevronLeftIcon && <chevronLeftIcon size={20} className="text-slate-600" />}
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
            >
              {chevronRightIcon && <chevronRightIcon size={20} className="text-slate-600" />}
            </button>
          </div>

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentTestimonial ? 'bg-blue-600' : 'bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;