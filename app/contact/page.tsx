'use client';

import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: '📍',
      title: 'Head Office',
      content: '123 Business Park, Andheri West,\nMumbai, Maharashtra 400053'
    },
    {
      icon: '📞',
      title: 'Phone',
      content: '+91 22 1234 5678\n+91 98765 43210'
    },
    {
      icon: '✉️',
      title: 'Email',
      content: 'info@primedecors.com\nsupport@primedecors.com'
    },
    {
      icon: '🕐',
      title: 'Business Hours',
      content: 'Monday - Saturday: 9:00 AM - 7:00 PM\nSunday: Closed'
    }
  ];

  const additionalFeatures = [
    {
      icon: '🚚',
      title: 'Free Delivery',
      description: 'Free delivery on orders above ₹50,000 within Maharashtra'
    },
    {
      icon: '🔧',
      title: 'Expert Installation',
      description: 'Professional installation service available across India'
    },
    {
      icon: '🛡️',
      title: 'Warranty Support',
      description: '10-year warranty on all premium surface products'
    },
    {
      icon: '📋',
      title: 'Custom Solutions',
      description: 'Tailored surface solutions for your specific needs'
    }
  ];

  return (
    <div className="bg-[#f3f3f3] text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-10">
        <p className="text-[12px] text-gray-500 tracking-[1px] mb-6">
          HOME &nbsp;&gt; &nbsp; CONTACT &nbsp; US
        </p>

        <div className="flex items-start gap-6">
          {/* LEFT BLACK BAR */}
          <div className="w-[4px] h-[120px] bg-black"></div>

          <div>
            {/* TITLE */}
            <h1 className="text-[56px] font-bold leading-[1.05] tracking-[-1px]">
              GET IN &nbsp;&nbsp; <br />
              <span className="text-[#f4c20d]">TOUCH</span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-gray-600 text-[15px] mt-5 max-w-[520px] leading-relaxed">
              Connect with our expert team to discuss your architectural surface needs and discover how Prime Decors can transform your vision into reality.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT INFO ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
          {contactInfo.map((info, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-[#f4c20d] rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">{info.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 transition-colors duration-300 group-hover:text-[#f4c20d]">{info.title}</h3>
              <p className="text-gray-600 leading-relaxed transition-colors duration-300 group-hover:text-gray-800 whitespace-pre-line">{info.content}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold leading-[1.2] relative">
            <span className="border-b-4 border-[#f4c20d] pb-1">SEND US A MESSAGE</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            We're here to help with your architectural surface requirements. Reach out and let's discuss your project.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#f4c20d] text-black transition-colors duration-300"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#f4c20d] text-black transition-colors duration-300"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#f4c20d] text-black transition-colors duration-300"
                  placeholder="+91 98765 43210"
                />
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#f4c20d] text-black transition-colors duration-300"
                  placeholder="How can we help you?"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-[#f4c20d] text-black resize-none transition-colors duration-300"
                placeholder="Tell us about your project or inquiry..."
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ================= ADDITIONAL FEATURES ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold leading-[1.2] relative">
            <span className="border-b-4 border-[#f4c20d] pb-1">WHY CHOOSE US</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            We go beyond just providing surfaces - we deliver complete solutions with unmatched support and service.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {additionalFeatures.map((feature, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-[#f4c20d] rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-4 transition-colors duration-300 group-hover:text-[#f4c20d]">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed transition-colors duration-300 group-hover:text-gray-800">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold leading-[1.2] relative">
            <span className="border-b-4 border-[#f4c20d] pb-1">VISIT OUR OFFICE</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            Come visit our headquarters and explore our premium surface solutions in person.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="h-96 bg-gray-200 rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d21.1458!2d79.0882!3d12.9766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd2c0e5c5c5c5c%3A0x3bd2c0e5c5c5c5c!2sNagpur%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1708766400000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              title="Prime Decors - Nagpur, Maharashtra, India"
            ></iframe>
          </div>
        </div>
      </section>

      {/* ================= SOCIAL MEDIA ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold leading-[1.2] relative">
            <span className="border-b-4 border-[#f4c20d] pb-1">CONNECT WITH US</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            Follow us on social media for updates, inspiration, and exclusive offers.
          </p>
        </div>
        
        <div className="flex justify-center space-x-6">
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12zm0-1c-5.514 0-10-4.486-10-10s4.486-10 10-10 10 4.486 10 10zm-2.5-9h-5v5h2v-3c0-2.21 1.79-4 4-4s4 1.79 4 4v3h2v-5c0-3.313-2.687-6-6-6-2.687 0 6 2.687 6 6v5h2v-3c0-2.21 1.79-4 4-4s4 1.79 4 4v3h2v-5c0-3.313-2.687-6-6-6z"/>
            </svg>
          </a>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 5.99 1.17 7.5 2.88v-2.06c-2.133.76-3.5 2.88-3.5 2.88v2.06c1.51-1.71 4.296-2.88 7.5-2.88zm0 1.41c-2.686 0-5 2.282-5 5.02 0 2.68 2.282 5 5.02 5 2.68-2.282 5-5.02 5-2.68-2.282 5-5.02 5-2.68-2.282-5-5.02-5zm3.5 7.5c-.827 0-1.5-.673-1.5-1.5s.673-1.5 1.5-1.5 1.5.673 1.5 1.5-.673 1.5-1.5 1.5zm1.5-9.5c0 .828-.672 1.5-1.5 1.5s-1.5-.672-1.5-1.5.672-1.5 1.5-1.5 1.5.672 1.5 1.5zm-3 4v-2h-2v2h-2v2h2v2h2v-2h2v-2z"/>
            </svg>
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-3.037v-3.037h3.037v-3.037c0-3.007 2.438-5.444 5.444-5.444h3.037v3.037h-3.037c-1.328 0-2.438.027-2.438 1.852v3.037h2.438v3.037c0 1.328.027 3.037 1.852 3.037h3.037v5.569h3.037c1.825 0 3.296-1.471 3.296-3.296v-5.569z"/>
            </svg>
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.748 5.094 5.094 0 01-2.825-.748zM12 15a3 3 0 100-6 3 3 0 000 6zm6.364-6.364l-1.414-1.414A6.97 6.97 0 0015.636 4.636l1.414 1.414A8.97 8.97 0 0118.364 8.636z"/>
            </svg>
          </a>
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white hover:bg-gray-800 transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.17C18.952 2.424 12.06 2.424 12.06 2.424s-6.892 0-11.316 1.592a3.016 3.016 0 00-2.122 2.17C0 12.065 1.062 15.19 3.48 15.19s3.48-3.125 3.48-3.125c5.424 0 11.316-1.592 11.316-1.592a3.016 3.016 0 002.122-2.17c1.595-1.592 7.537-1.592 7.537-1.592s5.942 0 7.537 1.592a3.016 3.016 0 002.122 2.17c1.595 1.592 7.537 1.592 7.537 1.592zm-14.625-2.17a3.016 3.016 0 00-2.122-2.17C0 12.065 1.062 15.19 3.48 15.19s3.48-3.125 3.48-3.125c5.424 0 11.316-1.592 11.316-1.592a3.016 3.016 0 002.122-2.17c1.595-1.592 7.537-1.592 7.537-1.592s5.942 0 7.537 1.592a3.016 3.016 0 002.122 2.17c1.595 1.592 7.537 1.592 7.537 1.592z"/>
            </svg>
          </a>
        </div>
      </section>


<Footer />
</div>
  )
}

