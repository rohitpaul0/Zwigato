import React, { useEffect, useRef, useState } from "react";
import { Award, Compass, Heart, Users, Target } from "lucide-react";

const teamMembers = [
  {
    name: "Ashwin Kumar",
    role: "Founder & Visionary",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Passionate about connecting local community kitchens directly to customers' doorsteps.",
  },
  {
    name: "Pooja Sharma",
    role: "Lead Chef & Menu Curator",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    bio: "Selects and designs weekly seasonal lists ensuring optimal nutrition and taste.",
  },
  {
    name: "Raj Patel",
    role: "Product Designer",
    img: "https://randomuser.me/api/portraits/men/83.jpg",
    bio: "Believes in designing accessible digital solutions that make ordering food a joy.",
  },
];

const RevealOnScroll = ({ children, className = "", delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-in-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function About() {
  const [heroLoaded, setHeroLoaded] = useState(false);

  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50/30 overflow-hidden select-none">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[65vh] min-h-[450px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1600&q=80"
            className="w-full h-full object-cover scale-105"
            alt="Delicious fresh food spreads"
            style={{
              animation: "kenburns 20s infinite alternate",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-900/60 to-gray-50/90"></div>
        </div>

        <div className={`relative z-10 max-w-4xl mx-auto px-6 text-center text-white transition-all duration-1000 transform ${
          heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <h1 className="text-4xl sm:text-6xl font-black mb-6 tracking-tight leading-tight">
            Savor the <span className="bg-gradient-to-r from-red-500 to-rose-400 bg-clip-text text-transparent">Moment</span>.
          </h1>
          <p className="text-sm sm:text-xl font-medium max-w-2xl mx-auto mb-10 text-gray-200 leading-relaxed">
            More than just a standard delivery app — we connect you directly with the heart of local, passionate kitchens.
          </p>
          <a href="#our-story">
            <button className="bg-red-600 hover:bg-red-750 text-white font-bold py-3.5 px-8 rounded-2xl shadow-xl shadow-red-500/20 hover:scale-105 active:scale-95 transition-all">
              Explore Our Story
            </button>
          </a>
        </div>

        <style>{`
          @keyframes kenburns {
            0% { transform: scale(1); }
            100% { transform: scale(1.08); }
          }
        `}</style>
      </section>

      {/* 2. STORY SECTION */}
      <section id="our-story" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <RevealOnScroll className="lg:w-1/2 relative group w-full">
            <div className="absolute -inset-4 bg-red-100 rounded-3xl rotate-2 opacity-30 group-hover:rotate-4 transition-all duration-500"></div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80"
              alt="Cozy local restaurant environment"
              className="relative rounded-3xl shadow-xl w-full object-cover transform group-hover:-translate-y-1 transition-all duration-500"
            />
          </RevealOnScroll>
          
          <RevealOnScroll delay={200} className="lg:w-1/2 text-left space-y-6">
            <div className="inline-flex items-center gap-1 bg-red-50 border border-red-100 text-red-650 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              <Target className="h-3.5 w-3.5" />
              Our Mission
            </div>
            <h2 className="text-3xl font-black text-gray-950 leading-tight sm:text-4xl">
              Crafting Fresh Experiences, <br /> Not Just Processing Orders.
            </h2>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              Zwigato started with a simple belief: high quality food should be readily accessible and the passionate chefs preparing it should be celebrated. We act as a reliable bridge.
            </p>
            <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
              From utilizing eco-friendly packaging standards to designing optimized local logistics routes, every meal ordered makes a positive structural impact.
            </p>
            
            {/* Stats block */}
            <div className="flex items-center gap-2.5 pt-4">
               <div>
                  <span className="text-2xl sm:text-3xl font-black text-red-650">30k+</span>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-0.5">Happy Diners</p>
               </div>
               <div className="w-px h-10 bg-gray-200 mx-6"></div>
               <div>
                  <span className="text-2xl sm:text-3xl font-black text-red-650">500+</span>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mt-0.5">Kitchen Partners</p>
               </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 3. CORE VALUES SECTION */}
      <section className="py-20 bg-white border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-black uppercase text-red-505 tracking-wider">Core Pillars</span>
            <h2 className="text-3xl font-extrabold text-gray-950">Why We Stand Out</h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Our service relies on simple standards of speed, local support, and environmental commitments.
            </p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Fresh & Organic Ingredients",
                icon: Heart,
                desc: "Every partner kitchen agrees to direct farmer sourcing, ensuring meals are packed with real nutrition.",
                color: "text-red-500 bg-red-50",
              },
              {
                title: "Rider Safety & Welfare",
                icon: Users,
                desc: "We provide fair competitive returns, insurance coverage, and flexible rosters to all our delivery riders.",
                color: "text-blue-500 bg-blue-54",
              },
              {
                title: "Eco-Insulated Green Packaging",
                icon: Compass,
                desc: "Insulated bags are fully biodegradable and delivery routes prioritize e-bike distribution to lower emissions.",
                color: "text-green-500 bg-green-54",
              },
            ].map((card, idx) => (
              <RevealOnScroll key={idx} delay={idx * 150} className="bg-gray-50/50 rounded-3xl p-8 border border-gray-150/40 shadow-sm flex flex-col space-y-4 hover:shadow-md hover:border-red-105 transition-all">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-950">{card.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase text-red-505 tracking-wider">Leadership</span>
          <h2 className="text-3xl font-extrabold text-gray-950">The Minds Behind Zwigato</h2>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {teamMembers.map((member, idx) => (
            <RevealOnScroll key={idx} delay={idx * 200} className="group">
              <div className="bg-white rounded-3xl shadow-lg border border-gray-150/30 p-6 text-center hover:border-red-100 transition-all flex flex-col items-center space-y-4">
                <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-red-550 to-rose-455">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-4 border-white shadow-sm transition-all"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-950 group-hover:text-red-650 transition-colors">{member.name}</h4>
                  <p className="text-red-500 text-[10px] font-extrabold uppercase mt-0.5 tracking-wider">{member.role}</p>
                </div>
                <p className="text-gray-550 text-xs italic leading-relaxed">
                  "{member.bio}"
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

    </div>
  );
}
