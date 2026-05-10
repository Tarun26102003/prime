'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    { id: 1, src: '/New-bg.jpg', title: 'Industrial Grade Surfaces' },
    { id: 2, src: '/img2.jpg', title: 'Premium Surface Solutions' },
    { id: 3, src: '/img3.jpg', title: 'Innovative Designs' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % carouselImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const categories = ['All', 'Quartz', 'Granite', 'Marble', 'Porcelain', 'Dekton'];

  const products = [
    {
      id: 1,
      name: 'PVC Panel',
      category: 'PVC',
      price: '₹3,825/sq ft',
      image: '/pvcpanel.jpg'
    },
    {
      id: 2,
      name: 'PVC Super Strong',
      category: 'PVC',
      price: '₹4,675/sq ft',
      image: '/Pvcsuperpannel.jpg'
    },
    {
      id: 3,
      name: 'Fluted Panel 10inch',
      category: 'Fluted',
      price: '₹5,525/sq ft',
      image: '/Fluttedpanel.jpg'
    },
    {
      id: 4,
      name: 'Fluted Panel 12inch',
      category: 'Fluted',
      price: '₹6,375/sq ft',
      image: '/Fluted12inch.jpg'
    },
    {
      id: 5,
      name: 'WPC 23MM',
      category: 'WPC',
      price: '₹7,225/sq ft',
      image: '/WPC23mm.jpg'
    },
    {
      id: 6,
      name: 'WPC 17mm',
      category: 'WPC',
      price: '₹6,375/sq ft',
      image: '/WPC17mm.jpg'
    },
    {
      id: 7,
      name: 'Marvel Sheet',
      category: 'Sheet',
      price: '₹8,075/sq ft',
      image: '/Marvelsheet.jpg'
    },
    {
      id: 8,
      name: 'Foam Sheet',
      category: 'Sheet',
      price: '₹2,975/sq ft',
      image: '/Foamsheet.jpg'
    },
    {
      id: 9,
      name: 'Wallpaper',
      category: 'Wallpaper',
      price: '₹2,125/sq ft',
      image: '/Wallpaper.jpg'
    },
    {
      id: 10,
      name: 'PVC Moulding',
      category: 'Moulding',
      price: '₹1,275/sq ft',
      image: '/PVCmoulding.jpg'
    }
  ];

  const trendingProducts = [
    {
      id: 1,
      name: 'OAK FINISH WPC PANEL',
      description: '23MM HIGH DENSITY',
      price: '₹1,050',
      unit: '/SQFT',
      label: 'NEW ARRIVAL',
      image: '/WPC23mm.jpg'
    },
    {
      id: 2,
      name: 'CHARCOAL FLUTED 17MM',
      description: 'INDUSTRIAL MATTE',
      price: '₹1,880',
      unit: '/SQFT',
      label: 'BEST SELLER',
      image: '/WPC17mm.jpg'
    },
    {
      id: 3,
      name: 'CARRARA GLOSSY MARBLE',
      description: 'UV COATED FINISH',
      price: '₹1,599',
      unit: '/SQFT',
      label: 'NEW ARRIVAL',
      image: '/Marvelsheet.jpg'
    },
    {
      id: 4,
      name: 'GEOMETRIC WAVE 3D',
      description: 'ACOUSTIC FOAM BOARD',
      price: '₹485',
      unit: '/PC',
      label: null,
      image: '/Foamsheet.jpg'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Rahul Sharma',
      rating: 5,
      review: 'Excellent quality PVC panels! The installation was smooth and the finish is exactly what we wanted for our office renovation.',
      date: '2 weeks ago',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 2,
      name: 'Priya Patel',
      rating: 5,
      review: 'Prime Decor has the best collection of WPC panels. The 23MM panels are incredibly durable and look premium.',
      date: '1 month ago',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      rating: 4,
      review: 'Great service and quality products. The fluted panels added a modern touch to our restaurant interior.',
      date: '1 month ago',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 4,
      name: 'Sneha Reddy',
      rating: 5,
      review: 'Outstanding customer service! They helped us choose the perfect marble sheets for our home. Highly recommend!',
      date: '2 months ago',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      rating: 5,
      review: 'The PVC moulding quality is exceptional. Perfect finish and great value for money.',
      date: '3 months ago',
      avatar: '/api/placeholder/100/100'
    },
    {
      id: 6,
      name: 'Anjali Gupta',
      rating: 4,
      review: 'Very satisfied with the foam boards. Good acoustic properties and easy to install.',
      date: '3 months ago',
      avatar: '/api/placeholder/100/100'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Carousel Background */}
        <div className="absolute inset-0">
          {carouselImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('${image.src}')`
              }}
            />
          ))}
        </div>
        
        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentSlide ? 'bg-yellow-400' : 'bg-white bg-opacity-50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-4xl">
            {/* Top left text */}
            <div className="mb-6">
              <p className="text-yellow-400 text-sm font-bold tracking-widest uppercase">
                INDUSTRIAL GRADE SURFACES
              </p>
            </div>
            
            {/* Main heading */}
            <div className="mb-6">
              <h2 className="text-5xl md:text-7xl font-black text-white mb-2 leading-tight">
                ARCHITECTURAL
              </h2>
              <h2 className="text-5xl md:text-7xl font-black text-yellow-400 leading-tight">
                EXCELLENCE
              </h2>
            </div>
            
            {/* Paragraph */}
            <div className="mb-8 max-w-2xl">
              <p className="text-white text-base leading-relaxed">
                Transforming high-traffic spaces with ultra-durable PVC, WPC, and designer fluted panels. 
                Engineered for durability, designed for luxury.
              </p>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-bold text-base hover:bg-yellow-300 transition-colors">
                EXPLORE CATALOG
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-bold text-base hover:bg-white hover:text-black transition-colors">
                REQUEST SAMPLES
              </button>
            </div>
          </div>
        </div>
        
        {/* Navigation arrows */}
        <div className="absolute bottom-8 right-8 flex items-center space-x-4 z-20">
          <Link 
            href={`/hero/${currentSlide + 1}`}
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-110"
            aria-label="View slide details"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </Link>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-110"
            aria-label="Previous slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={() => setCurrentSlide((prev) => (prev + 1) % carouselImages.length)}
            className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-110"
            aria-label="Next slide"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      {/* Surface Categories */}
<section className="py-20 bg-white">
  <div className="container mx-auto px-4">

    {/* Section Header */}
    <div className="flex items-center justify-between mb-12">
      <h2 className="text-4xl font-bold text-black relative inline-block">
        SURFACE CATEGORIES
        <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"></span>
      </h2>

      <a
        href="#"
        className="text-black font-medium hover:text-yellow-400 transition-colors"
      >
        VIEW ALL MATERIALS
      </a>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

      {products.slice(0,8).map((product) => (
        <div
          key={product.id}
          className="relative group overflow-hidden rounded-lg cursor-pointer"
        >

          <div className="relative h-80">

            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

            <div className="absolute inset-0 p-6 flex flex-col justify-between">

              <div>
                <h3 className="text-white text-2xl font-bold">
                  {product.name}
                </h3>

                <p className="text-white text-sm">
                  {product.category}
                </p>
              </div>

              <div className="flex justify-end">
                <Link 
                  href={`/category/${product.id}`}
                  className="w-12 h-12 bg-white rounded-lg flex items-center justify-center hover:bg-yellow-400 transition-all duration-300 transform hover:scale-110 group"
                >
                  <svg
                    className="w-6 h-6 text-black group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>

            </div>

          </div>

        </div>
      ))}

    </div>

  </div>
</section>

      {/* Trending Now */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-black relative">
                TRENDING NOW
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"></span>
              </h2>
              <p className="text-gray-600 mt-4 text-lg">THE MOST SOUGHT-AFTER TEXTURES THIS SEASON</p>
            </div>
          </div>
          
          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                {/* Product Image */}
                <div className="relative h-48">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  
                  {/* Label Badge */}
                  {product.label && (
                    <div className="absolute top-2 left-2 bg-yellow-400 text-black px-3 py-1 text-xs font-bold rounded">
                      {product.label}
                    </div>
                  )}
                </div>
                
                {/* Product Info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-black mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">{product.description}</p>
                  
                  {/* Price */}
                  <div className="flex items-baseline mb-4">
                    <span className="text-2xl font-bold text-black">{product.price}</span>
                    <span className="text-sm text-gray-600 ml-1">{product.unit}</span>
                  </div>
                  
                  {/* Details Button */}
                  <div className="flex justify-end">
                    <Link 
                      href={`/buy/${product.id}`}
                      className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors flex items-center"
                    >
                      DETAILS
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold text-black relative">
                TESTIMONIALS
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-yellow-400"></span>
              </h2>
              <p className="text-gray-600 mt-4 text-lg">WHAT OUR CUSTOMERS SAY</p>
            </div>
            <a href="#" className="text-black font-medium hover:text-yellow-400 transition-colors">
              VIEW ALL REVIEWS
            </a>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                {/* Customer Info */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-3 flex items-center justify-center">
                    <span className="text-gray-600 text-sm font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-black">{testimonial.name}</h4>
                    <div className="flex items-center">
                      {/* Star Rating */}
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462a1 1 0 00.95-.69l1.07-3.292c.3-.921-.603-.921-1.902 0l-1.07 3.292a1 1 0 00-.95.69H8.954a1 1 0 00-.95-.69l-1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="text-sm text-gray-600 ml-2">({testimonial.rating}.0)</span>
                    </div>
                  </div>
                </div>
                
                {/* Review Text */}
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "{testimonial.review}"
                </p>
                
                {/* Date */}
                <p className="text-sm text-gray-500">
                  {testimonial.date}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Trade Network CTA */}
      <section className="py-20 bg-gradient-to-r from-yellow-400 to-yellow-500">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
            JOIN THE TRADE NETWORK
          </h2>
          <p className="text-xl text-black mb-8 max-w-2xl mx-auto">
            Get exclusive access to trade pricing, new product launches, and industry insights
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-full text-black bg-white border-2 border-black focus:outline-none focus:border-yellow-600"
            />
            <button className="bg-black text-yellow-400 px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition-colors">
              SIGN UP NOW
            </button>
          </div>
        </div>
      </section>

      
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">PRIME DECOR</h3>
              <p className="text-gray-400">Premium industrial grade surfaces for your projects.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Quartz</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Granite</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Marble</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Porcelain</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
