import React from "react";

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

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* HERO SECTION */}
      <section className="relative flex flex-col justify-center items-center py-20 px-6">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80"
          className="absolute object-cover w-full h-full top-0 left-0"
          alt="Food Delivery Hero"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 max-w-2xl pt-20 text-center">
          <h1 className="text-5xl font-extrabold text-orange-500 drop-shadow-2xl mb-3">
            Who We Are
          </h1>
          <p className="text-2xl text-gray-200 mb-6">
            Changing the way you experience food—fresh, fast, and community-driven.
          </p>
          <span className="inline-block bg-orange-600 text-white rounded-full px-4 py-2 uppercase text-sm tracking-widest shadow-md animate-bounce">
            Made With Love & Local Flavors
          </span>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="container mx-auto flex flex-col md:flex-row items-center gap-12 my-20 px-6 max-w-6xl">
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1470&q=80"
            alt="Our Story"
            className="rounded-3xl shadow-lg"
          />
        </div>
        <div className="md:w-1/2 bg-white/70 backdrop-blur-lg p-8 rounded-3xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-orange-700">Our Story</h2>
          <p className="text-lg text-gray-700 mb-3">
            Every great meal brings people together. Our mission is to connect neighborhoods with amazing food experiences—delivered with care, speed, and a smile.
          </p>
          <p className="text-lg text-gray-700">
            From small kitchens to smart delivery, we blend technology with local flavors to ensure every dish is fresh, authentic, and full of love.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gradient-to-r from-orange-100 via-white to-orange-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-extrabold text-orange-700 mb-10">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-3xl shadow hover:scale-105 transition-all">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Fresh Ingredients"
                className="w-full h-48 object-cover rounded-2xl mb-5"
              />
              <h3 className="text-xl font-bold text-orange-700 mb-2">
                Fresh Ingredients
              </h3>
              <p className="text-gray-600">
                Every dish starts with handpicked ingredients sourced from trusted local vendors.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow hover:scale-105 transition-all">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Fast Delivery"
                className="w-full h-48 object-cover rounded-2xl mb-5"
              />
              <h3 className="text-xl font-bold text-orange-700 mb-2">
                Lightning Fast Delivery
              </h3>
              <p className="text-gray-600">
                Our riders ensure your food arrives fresh, hot, and on time — every time.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow hover:scale-105 transition-all">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                alt="Community Love"
                className="w-full h-48 object-cover rounded-2xl mb-5"
              />
              <h3 className="text-xl font-bold text-orange-700 mb-2">Community Love</h3>
              <p className="text-gray-600">
                With each order, we support local kitchens and help communities grow stronger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="container mx-auto my-20 px-4">
        <h2 className="text-3xl font-extrabold text-orange-800 text-center mb-10">
          Meet Our Team
        </h2>
        <div className="flex flex-wrap gap-8 justify-center">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center bg-white shadow-lg rounded-2xl p-6 w-72 hover:bg-orange-50 transition-all"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-orange-200 mb-4"
              />
              <h4 className="font-semibold text-lg text-orange-700 mb-1">{member.name}</h4>
              <span className="text-sm text-gray-500 mb-2">{member.role}</span>
              <p className="text-gray-600 text-center">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA / QUOTE */}
      <section className="bg-orange-600 py-10 text-white text-center">
        <p className="text-xl italic mb-2">
          “Good food brings good people together.”
        </p>
        <span className="font-semibold">Join us and taste the difference!</span>
      </section>
    </div>
  );
}
