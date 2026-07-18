import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    // Simulate sending email
    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Clear popup after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3500);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-950 sm:text-5xl">
            Get in <span className="bg-gradient-to-r from-red-650 to-rose-500 bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-gray-500 text-base leading-relaxed">
            Have questions about our deliveries, restaurant partnerships, or corporate buffet orders? Drop us a message and we'll reply shortly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
          
          {/* Column 1: Info Directory */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-150/40 border border-gray-100/50 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-950">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 flex-shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Our Address</h3>
                    <p className="text-sm text-gray-500 mt-1">128 Foodie Boulevard</p>
                    <p className="text-sm text-gray-500">Gourmet District, NY 10001</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 flex-shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Phone & Mobile</h3>
                    <p className="text-sm text-gray-500 mt-1">+1 (800) 555-ZWIG</p>
                    <p className="text-sm text-gray-500">Mon-Fri (10am - 10pm)</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 flex-shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Email Enquiries</h3>
                    <p className="text-sm text-gray-500 mt-1">hello@zwigato-eats.com</p>
                    <p className="text-sm text-gray-500">support@zwigato.com</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-650 flex-shrink-0">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Business Hours</h3>
                    <p className="text-sm text-gray-500 mt-1">Mon - Fri: 10:00 AM - 11:00 PM</p>
                    <p className="text-sm text-gray-500">Sat - Sun: 09:00 AM - 12:00 AM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Slogan Tag */}
            <div className="bg-red-50/50 rounded-2xl p-4 border border-red-100/50">
              <p className="text-xs text-red-800 font-semibold text-center italic">
                "Our customer satisfaction team is available 24/7 for active delivery claims."
              </p>
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-150/40 border border-gray-100/50 lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-950 mb-6">Send Us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-150 outline-none focus:border-red-400 focus:bg-white text-sm text-gray-800 placeholder-gray-400 transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-150 outline-none focus:border-red-400 focus:bg-white text-sm text-gray-800 placeholder-gray-400 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="How can we help you?"
                  className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-150 outline-none focus:border-red-400 focus:bg-white text-sm text-gray-800 placeholder-gray-400 transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                  Message Content
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Write details of your message..."
                  className="w-full bg-gray-50 rounded-xl px-4 py-3.5 border border-gray-150 outline-none focus:border-red-400 focus:bg-white text-sm text-gray-800 placeholder-gray-400 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full sm:w-auto px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 tracking-wide shadow-lg shadow-red-200 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 cursor-pointer"
              >
                {isSending ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4.5 w-4.5" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Mock Map Placeholder */}
        <div className="mt-16 bg-white rounded-3xl p-6 shadow-xl shadow-gray-150/40 border border-gray-100/50">
          <h2 className="text-lg font-bold text-gray-950 mb-4">Our Food Center Hub</h2>
          
          <div className="relative h-96 w-full rounded-2xl overflow-hidden bg-blue-50 border border-gray-100 flex items-center justify-center">
            {/* Styled vector elements acting as mock roads */}
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,transparent_49%,#000_50%,#000_51%,transparent_52%),linear-gradient(0deg,transparent_49%,#000_50%,#000_51%,transparent_52%)] bg-[size:40px_40px]" />
            <div className="absolute top-1/3 left-0 w-full h-8 bg-gray-250/20 transform -rotate-6" />
            <div className="absolute top-0 left-1/4 w-12 h-full bg-gray-250/20 transform rotate-12" />
            
            {/* Local River Mockup */}
            <div className="absolute bottom-0 right-0 w-2/5 h-2/5 bg-blue-200/50 rounded-tl-full filter blur-md" />

            {/* Pins and Tags */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative flex h-14 w-14 items-center justify-center">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <div className="relative rounded-full h-10 w-10 bg-red-600 flex items-center justify-center shadow-lg border-2 border-white text-white">
                  <MapPin className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-2 bg-gray-950 text-white rounded-xl px-4 py-2 text-xs font-semibold shadow-xl border border-gray-800 text-center">
                <p>Zwigato Headquarters</p>
                <p className="text-[10px] text-red-400 font-normal">Gourmet District, NY</p>
              </div>
            </div>

            {/* Map UI overlays */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2.5 text-[10px] font-semibold text-gray-600 border border-gray-200 shadow-md">
              GPS: 40.7128° N, 74.0060° W
            </div>
            <div className="absolute top-4 right-4 bg-white rounded-lg p-1.5 flex flex-col gap-1 border border-gray-200 shadow-md">
              <button className="w-8 h-8 rounded-md bg-gray-50 flex items-center justify-center hover:bg-gray-150 text-sm font-bold text-gray-700">+</button>
              <button className="w-8 h-8 rounded-md bg-gray-50 flex items-center justify-center hover:bg-gray-150 text-sm font-bold text-gray-700">-</button>
            </div>
          </div>
        </div>

      </div>

      {/* Submission Toast Alert */}
      {isSubmitted && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-gray-950 text-white rounded-2xl py-4 px-6 shadow-2xl border border-gray-800 animate-slide-up">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0 shadow-md">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold">Message Submitted!</p>
            <p className="text-xs text-gray-400">Thanks for writing. Check your email soon.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
