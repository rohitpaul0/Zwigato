import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Clara Mercer",
    role: "Local Food Blogger",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    text: "Zwigato has completely changed my weekday routine! The food arrives consistently hot and fresh. The peri peri roll is an absolute must-try!",
  },
  {
    id: 2,
    name: "Marcus Vane",
    role: "Software Designer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    text: "The slide-in promo system works flawlessly, and checkout takes literally 2 seconds. The delivery speeds in my district are unmatched.",
  },
  {
    id: 3,
    name: "Samantha Ruiz",
    role: "Working Mother",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
    rating: 5,
    text: "Ordering fresh salads and vegan sandwiches for my family is so simple. The ingredients are premium and local. Highly recommend the Clover Salad!",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50/50 border-t border-b border-gray-150/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl font-extrabold text-gray-950 sm:text-4xl">
            Loved by Local <span className="text-red-655">Foodies</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
            Here's what our daily foodies are saying about their dining experience, delivery speed, and gourmet quality.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg shadow-gray-100/50 hover:shadow-xl hover:border-red-100 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Stars Indicator */}
                <div className="flex items-center gap-1.5 text-amber-400">
                  {[...Array(entry.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "{entry.text}"
                </p>
              </div>

              {/* User Profile */}
              <div className="flex items-center gap-3 pt-6 border-t border-gray-50 mt-6">
                <img
                  src={entry.avatar}
                  alt={entry.name}
                  className="h-11 w-11 rounded-full object-cover border border-gray-200"
                />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{entry.name}</h4>
                  <p className="text-2-xs text-red-500 font-bold uppercase tracking-wider">{entry.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
