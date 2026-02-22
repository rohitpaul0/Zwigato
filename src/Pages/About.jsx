import React, { useEffect, useRef, useState } from "react";

const teamMembers = [
  {
    name: "Ashwin Kumar",
    role: "Founder & Visionary",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Passionate about connecting people with local food and empowering small businesses.",
  },
  {
    name: "Pooja Sharma",
    role: "Lead Chef & Menu Curator",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    bio: "Curates a menu packed with locally sourced, delicious meals every week.",
  },
  {
    name: "Raj Patel",
    role: "Product Designer",
    img: "https://randomuser.me/api/portraits/men/83.jpg",
    bio: "Believes in design that makes ordering food a joy, not a chore.",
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
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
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
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=1920&q=80"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
            alt="Food Hero"
            style={{
              animation: "kenburns 20s infinite alternate",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-gray-50/90"></div>
        </div>

        <div className={`relative z-10 container mx-auto px-6 text-center text-white transition-opacity duration-1000 transform ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-lg">
            Savor the <span className="text-orange-500">Moment</span>.
          </h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto mb-10 text-gray-200">
            More than just delivery — we bring the heart of local kitchens straight to your doorstep.
          </p>
          <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-full shadow-xl transition-transform transform hover:scale-105 active:scale-95 duration-300">
            Explore Our Story
          </button>
        </div>

        {/* Custom Keyframe for minimal Ken Burns Effect */}
        <style>{`
          @keyframes kenburns {
            0% { transform: scale(1); }
            100% { transform: scale(1.1); }
          }
        `}</style>
      </section>

      {/* STORY SECTION */}
      <section className="py-24 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <RevealOnScroll className="md:w-1/2 relative group">
              <div className="absolute -inset-4 bg-orange-200 rounded-3xl rotate-3 opacity-30 group-hover:rotate-6 transition-transform duration-500"></div>
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                alt="Our Journey"
                className="relative rounded-3xl shadow-2xl w-full object-cover transform group-hover:-translate-y-2 transition-transform duration-500"
              />
            </RevealOnScroll>
            
            <RevealOnScroll delay={200} className="md:w-1/2 text-left">
              <h4 className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-2">Our Mission</h4>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Crafting Experiences, <br /> Not Just Delivering Food.
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Zwigato started with a simple idea: good food should be accessible, and the hands that prepare it should be celebrated. We aren't just an app; we are a bridge between passionate chefs and hungry souls.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                From reducing our carbon footprint with smart logistics to ensuring fair wages for our partners, every order you place makes a difference.
              </p>
              <div className="flex gap-4">
                 <div className="flex flex-col">
                    <span className="text-3xl font-bold text-orange-600">10k+</span>
                    <span className="text-gray-500 text-sm">Happy Customers</span>
                 </div>
                 <div className="w-px bg-gray-300 mx-4"></div>
                 <div className="flex flex-col">
                    <span className="text-3xl font-bold text-orange-600">500+</span>
                    <span className="text-gray-500 text-sm">Partner Restaurants</span>
                 </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - CARDS */}
      <section className="py-24 bg-orange-50/50">
        <div className="container mx-auto px-6 max-w-7xl">
          <RevealOnScroll className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Why We Stand Out</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">We don't just deliver food; we deliver a promise of quality, speed, and sustainability.</p>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Fresh & Local",
                img: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=800&q=80",
                desc: "Sourced directly from local farms and kitchens to your table.",
                delay: 0
              },
              {
                title: "Super-Fast Delivery",
                img: "https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?auto=format&fit=crop&w=800&q=80",
                desc: "Optimized routes to ensure your meal arrives hot and fresh.",
                delay: 200
              },
              {
                title: "Eco-Friendly",
                img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
                desc: "Committed to sustainable packaging and electric delivery fleets.",
                delay: 400
              }
            ].map((item, index) => (
              <RevealOnScroll key={index} delay={item.delay} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow duration-300 group">
                <div className="h-56 overflow-hidden">
                   <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out" />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <RevealOnScroll className="text-center mb-20">
             <h2 className="text-4xl font-extrabold text-gray-900">The Minds Behind Zwigato</h2>
          </RevealOnScroll>

          <div className="flex flex-wrap justify-center gap-12">
            {teamMembers.map((member, idx) => (
              <RevealOnScroll key={idx} delay={idx * 200} className="w-80 group">
                <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-6 text-center border border-gray-100 hover:border-orange-200 transition-colors">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-red-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  <div className="relative w-32 h-32 mx-auto mb-6 rounded-full p-1 bg-gradient-to-tr from-orange-300 to-transparent">
                     <img
                       src={member.img}
                       alt={member.name}
                       className="w-full h-full rounded-full object-cover border-4 border-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-500"
                     />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
                  <p className="text-orange-600 text-sm font-medium mb-4 uppercase tracking-wide">{member.role}</p>
                  <p className="text-gray-500 text-sm italic">"{member.bio}"</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL SLOGAN */}
      <section className="py-20 bg-gray-900 text-white text-center px-6">
        <RevealOnScroll>
          <h2 className="text-3xl md:text-5xl font-serif italic mb-6">"Taste the love in every bite."</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
          <button className="bg-transparent border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white font-bold py-3 px-10 rounded-full transition-all duration-300 uppercase tracking-wider text-sm">
            Join The Family
          </button>
        </RevealOnScroll>
      </section>
    </div>
  );
}
