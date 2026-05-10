'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

const products = [
  {
    id: 1,
    name: 'WPC PANEL 23MM - OAK FINISH',
    category: 'WPC LOUVER PANELS',
    price: '₹1,050',
    image: '/WPC23mm.jpg',
    badge: 'NEW ARRIVAL',
    description: 'Premium WPC panels with natural oak finish, perfect for modern architectural designs. 23MM thickness provides excellent durability and long-lasting performance.',
    specs: ['23MM Thickness', 'Oak Finish', 'Water Resistant', 'Easy Installation', 'Eco-friendly', 'Termite Resistant'],
    dimensions: '8ft x 4ft',
    warranty: '10 Years',
    features: ['Eco-friendly material', 'Termite resistant', 'Fire retardant', 'Low maintenance', 'Weather resistant'],
    applications: ['Interior Walls', 'Partitions', 'Ceilings', 'Furniture', 'Decorative Panels']
  },
  {
    id: 2,
    name: 'CARRARA WHITE GLOSSY PANEL',
    category: 'UV MARBLE SHEET',
    price: '₹1,599',
    image: '/Marvelsheet.jpg',
    description: 'Luxurious Carrara white marble sheets with glossy UV coating for premium interior spaces. Perfect for creating elegant, sophisticated environments.',
    specs: ['Glossy Finish', 'UV Coated', 'Scratch Resistant', 'High Gloss', 'Premium Quality', 'Durable'],
    dimensions: '8ft x 4ft',
    warranty: '15 Years',
    features: ['High gloss finish', 'UV protection', 'Scratch resistant', 'Easy to clean', 'Premium look'],
    applications: ['Walls', 'Countertops', 'Backsplashes', 'Bathrooms', 'Kitchens']
  },
  {
    id: 3,
    name: 'CHARCOAL FLUTED 17MM PANEL',
    category: 'CHARCOAL LOUVERS',
    price: '₹1,880',
    image: '/WPC17mm.jpg',
    badge: 'SALE -15%',
    description: 'Modern charcoal fluted panels with 17MM thickness, ideal for contemporary interiors. Creates stunning visual depth and texture.',
    specs: ['17MM Thickness', 'Fluted Design', 'Charcoal Color', 'Modern Look', 'Textured Surface'],
    dimensions: '8ft x 4ft',
    warranty: '8 Years',
    features: ['Contemporary design', 'Textured surface', 'Easy installation', 'Durable finish', 'Modern appeal'],
    applications: ['Feature Walls', 'Office Interiors', 'Retail Spaces', 'Hotels', 'Restaurants']
  },
  {
    id: 4,
    name: 'WALNUT TEXTURE PVC 10 INCH',
    category: 'PVC PANELS',
    price: '₹835',
    image: '/pvcpanel.jpg',
    description: 'Classic walnut texture PVC panels with 10-inch width, perfect for traditional and modern spaces. Lightweight and easy to install.',
    specs: ['10 Inch Width', 'Walnut Texture', 'PVC Material', 'Lightweight', 'Waterproof'],
    dimensions: '8ft x 4ft',
    warranty: '5 Years',
    features: ['Classic walnut look', 'Lightweight', 'Waterproof', 'Budget-friendly', 'Easy maintenance'],
    applications: ['Bedrooms', 'Living Rooms', 'Offices', 'Retail', 'Hospitality']
  },
  {
    id: 5,
    name: 'SCANDINAVIAN PINE 12MM SLATS',
    category: 'WPC LOUVER PANELS',
    price: '₹1,195',
    image: '/Fluted12inch.jpg',
    description: 'Natural Scandinavian pine design with 12MM slats for Nordic-inspired interiors. Creates a warm, inviting atmosphere.',
    specs: ['12MM Slats', 'Pine Finish', 'Scandinavian Design', 'Natural Look', 'Sustainable'],
    dimensions: '8ft x 4ft',
    warranty: '10 Years',
    features: ['Natural pine finish', 'Sustainable material', 'Nordic design', 'Warm appearance', 'Eco-friendly'],
    applications: ['Residential', 'Hotels', 'Spas', 'Wellness Centers', 'Modern Offices']
  },
  {
    id: 6,
    name: 'GEOMETRIC WAVE 3D FOAM',
    category: '3D FOAM BOARDS',
    price: '₹485',
    image: '/Foamsheet.jpg',
    badge: 'NEW ARRIVAL',
    description: 'Innovative geometric wave 3D foam boards for unique wall textures and designs. Perfect for creating statement walls.',
    specs: ['3D Design', 'Wave Pattern', 'Lightweight', 'Easy Cut', 'Textured Surface'],
    dimensions: '4ft x 8ft',
    warranty: '3 Years',
    features: ['Unique 3D pattern', 'Lightweight', 'Easy to cut', 'Affordable', 'Creative design'],
    applications: ['Feature Walls', 'Art Installations', 'Retail Displays', 'Exhibitions', 'Creative Spaces']
  },
  {
    id: 7,
    name: 'PREMIUM MOULDING PANEL',
    category: 'PVC PANELS',
    price: '₹750',
    image: '/PVCmoulding.jpg',
    description: 'Premium PVC molding panels for decorative wall accents and borders. Adds elegance to any interior space.',
    specs: ['Molding Design', 'PVC Material', 'Decorative', 'Easy Install', 'Versatile'],
    dimensions: '8ft x 4ft',
    warranty: '5 Years',
    features: ['Decorative molding', 'Versatile use', 'Easy installation', 'Cost-effective', 'Professional finish'],
    applications: ['Wall Borders', 'Ceiling Trims', 'Door Frames', 'Window Frames', 'Decorative Accents']
  },
  {
    id: 8,
    name: 'SUPER PVC PANEL',
    category: 'PVC PANELS',
    price: '₹920',
    image: '/Pvcsuperpannel.jpg',
    description: 'Super strength PVC panels with enhanced durability for high-traffic areas. Built to withstand demanding environments.',
    specs: ['Super Strong', 'Enhanced Durability', 'High Impact', 'Long Lasting', 'Heavy Duty'],
    dimensions: '8ft x 4ft',
    warranty: '7 Years',
    features: ['Extra durable', 'High impact resistance', 'Long-lasting', 'Commercial grade', 'Easy maintenance'],
    applications: ['Commercial Spaces', 'High Traffic Areas', 'Public Buildings', 'Hospitals', 'Schools']
  },
  {
    id: 9,
    name: 'FLUTED DECORATIVE PANEL',
    category: 'WPC LOUVER PANELS',
    price: '₹1,350',
    image: '/Fluttedpanel.jpg',
    badge: 'TRENDING',
    description: 'Trending fluted decorative panels with modern architectural appeal. Creates sophisticated visual interest in any space.',
    specs: ['Fluted Design', 'Decorative', 'Modern Style', 'Premium Finish', 'Architectural'],
    dimensions: '8ft x 4ft',
    warranty: '12 Years',
    features: ['Trending design', 'Architectural appeal', 'Premium finish', 'Modern aesthetic', 'Versatile'],
    applications: ['Modern Homes', 'Corporate Offices', 'Luxury Hotels', 'High-end Retail', 'Architectural Projects']
  }
]

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))
  
  if (!product) {
    return <div>Product not found</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Product Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex text-sm text-gray-500">
            <a href="/catalog" className="hover:text-gray-700">Catalog</a>
            <span className="mx-2">›</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  {product.badge}
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1,2,3,4].map((i) => (
                <div key={i} className="bg-gray-200 rounded h-20 cursor-pointer hover:opacity-80"></div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-lg text-gray-600">{product.category}</p>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-4xl font-bold text-yellow-600">{product.price}</span>
              <span className="text-gray-500">per sq ft</span>
            </div>

            <div className="prose prose-lg text-gray-600">
              <p>{product.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Dimensions</h3>
                <p className="text-gray-600">{product.dimensions}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Warranty</h3>
                <p className="text-gray-600">{product.warranty}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                Request Sample
              </button>
              <button className="flex-1 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                Add to Quote
              </button>
            </div>
          </div>
        </div>

        {/* Specifications */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Technical Specifications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.specs.map((spec, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                    <span className="text-gray-700">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications */}
            <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Applications</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.applications.map((app, index) => (
                  <div key={index} className="bg-gray-50 px-4 py-3 rounded-lg text-center text-sm font-medium text-gray-700 hover:bg-yellow-50 transition-colors">
                    {app}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div>
            <div className="bg-yellow-50 rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Installation Info */}
            <div className="bg-blue-50 rounded-lg p-6 mt-6">
              <h3 className="font-bold text-gray-900 mb-4">Installation & Support</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Professional installation available</li>
                <li>• Free technical support</li>
                <li>• Installation guide included</li>
                <li>• 30-day money-back guarantee</li>
                <li>• Nationwide shipping</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4).map(relatedProduct => (
              <div key={relatedProduct.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-48 bg-gray-200">
                  <img 
                    src={relatedProduct.image} 
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 text-sm">{relatedProduct.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-yellow-600">{relatedProduct.price}</span>
                    <a 
                      href={`/product/${relatedProduct.id}`}
                      className="text-gray-600 hover:text-yellow-600 text-sm font-medium"
                    >
                      View →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
