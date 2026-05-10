'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

const heroSlides = [
  {
    id: 1,
    title: 'INDUSTRIAL GRADE SURFACES',
    heading: 'ARCHITECTURAL EXCELLENCE',
    description: 'Transforming high-traffic spaces with ultra-durable PVC, WPC, and designer fluted panels. Engineered for durability, designed for luxury.',
    image: '/New-bg.jpg',
    features: [
      'Ultra-durable materials for high-traffic areas',
      'Premium architectural finishes',
      'Custom design solutions',
      'Sustainable and eco-friendly options',
      'Professional installation services'
    ],
    applications: [
      'Commercial Buildings',
      'Retail Spaces',
      'Hospitality Venues',
      'Healthcare Facilities',
      'Educational Institutions'
    ],
    materials: ['PVC Panels', 'WPC Louvers', 'Fluted Panels', '3D Foam Boards'],
    warranty: '15 Years',
    installation: 'Professional installation available nationwide',
    specifications: {
      thickness: '10MM - 23MM',
      sizes: '8ft x 4ft, 4ft x 8ft',
      finish: 'Matte, Glossy, Textured',
      fireRating: 'Class A',
      waterResistance: '100% Waterproof'
    }
  },
  {
    id: 2,
    title: 'PREMIUM SURFACE SOLUTIONS',
    heading: 'LUXURY INTERIORS',
    description: 'Elevate your interior spaces with our premium surface solutions. From modern minimalist to luxurious traditional designs.',
    image: '/img2.jpg',
    features: [
      'Luxury surface materials',
      'Custom texture options',
      'Advanced UV protection',
      'Low maintenance solutions',
      'Design consultation services'
    ],
    applications: [
      'Residential Projects',
      'Luxury Hotels',
      'Corporate Offices',
      'High-end Retail',
      'Restaurants & Cafes'
    ],
    materials: ['Marble Sheets', 'Porcelain Tiles', 'Designer Panels', 'Acoustic Solutions'],
    warranty: '20 Years',
    installation: 'Expert installation with warranty',
    specifications: {
      thickness: '12MM - 25MM',
      sizes: 'Custom sizes available',
      finish: 'Premium gloss, satin, matte',
      fireRating: 'Class A+',
      waterResistance: 'Waterproof & stain-resistant'
    }
  },
  {
    id: 3,
    title: 'INNOVATIVE DESIGNS',
    heading: 'MODERN ARCHITECTURE',
    description: 'Cutting-edge surface solutions for contemporary architecture. Pushing the boundaries of design and functionality.',
    image: '/img3.jpg',
    features: [
      'Innovative 3D designs',
      'Smart surface technology',
      'Integrated lighting options',
      'Sustainable manufacturing',
      'Rapid prototyping services'
    ],
    applications: [
      'Modern Architecture',
      'Art Installations',
      'Exhibition Spaces',
      'Tech Offices',
      'Creative Studios'
    ],
    materials: ['3D Foam Boards', 'Geometric Panels', 'LED Integration', 'Smart Surfaces'],
    warranty: '10 Years',
    installation: 'Specialized installation team',
    specifications: {
      thickness: '5MM - 30MM',
      sizes: 'Fully customizable',
      finish: 'Custom textures & patterns',
      fireRating: 'Class A',
      waterResistance: 'Moisture resistant'
    }
  }
]

export default function HeroSlideDetails() {
  const { slideId } = useParams()
  const slide = heroSlides.find(s => s.id === parseInt(slideId))
  
  if (!slide) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Slide Not Found</h1>
          <Link href="/" className="text-yellow-600 hover:text-yellow-700 font-semibold">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${slide.image}')` }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <p className="text-yellow-400 text-sm font-bold tracking-widest uppercase mb-4">
              {slide.title}
            </p>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              {slide.heading}
            </h1>
            <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              {slide.description}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Features */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slide.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Applications</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {slide.applications.map((app, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-yellow-50 transition-colors">
                    <span className="text-gray-800 font-medium">{app}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Materials */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Available Materials</h2>
              <div className="flex flex-wrap gap-3">
                {slide.materials.map((material, index) => (
                  <span key={index} className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-medium">
                    {material}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Specifications */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Specifications</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Thickness</span>
                  <p className="font-semibold text-gray-900">{slide.specifications.thickness}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Sizes</span>
                  <p className="font-semibold text-gray-900">{slide.specifications.sizes}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Finish</span>
                  <p className="font-semibold text-gray-900">{slide.specifications.finish}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Fire Rating</span>
                  <p className="font-semibold text-gray-900">{slide.specifications.fireRating}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Water Resistance</span>
                  <p className="font-semibold text-gray-900">{slide.specifications.waterResistance}</p>
                </div>
              </div>
            </div>

            {/* Warranty & Support */}
            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Warranty & Support</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{slide.warranty} Warranty</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-yellow-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{slide.installation}</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gray-900 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Ready to Transform?</h3>
              <p className="text-gray-300 mb-6">Get started with your project today</p>
              <div className="space-y-3">
                <Link href="/catalog" className="block w-full bg-yellow-400 text-black text-center px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                  Explore Catalog
                </Link>
                <button className="w-full border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors">
                  Request Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
