'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

const trendingProducts = [
  {
    id: 1,
    name: 'OAK FINISH WPC PANEL',
    description: '23MM HIGH DENSITY',
    price: '₹1,050',
    unit: '/SQFT',
    label: 'NEW ARRIVAL',
    image: '/WPC23mm.jpg',
    fullDescription: 'Premium WPC panels with natural oak finish, perfect for modern architectural designs. 23MM thickness provides excellent durability and long-lasting performance.',
    features: [
      '23MM High Density',
      'Natural Oak Finish',
      'Water Resistant',
      'Termite Proof',
      'Easy Installation',
      '10 Years Warranty'
    ],
    specifications: {
      material: 'Wood Plastic Composite',
      thickness: '23MM',
      sizes: '8ft x 4ft, 4ft x 8ft',
      finish: 'Natural Oak',
      fireRating: 'Class A',
      weight: '4.2 kg/sq ft'
    },
    applications: [
      'Interior Walls',
      'Partitions',
      'Ceilings',
      'Furniture',
      'Decorative Panels'
    ],
    stock: 500,
    minOrder: 50,
    delivery: '3-5 business days'
  },
  {
    id: 2,
    name: 'CHARCOAL FLUTED 17MM',
    description: 'INDUSTRIAL MATTE',
    price: '₹1,880',
    unit: '/SQFT',
    label: 'BEST SELLER',
    image: '/WPC17mm.jpg',
    fullDescription: 'Modern charcoal fluted panels with 17MM thickness, ideal for contemporary interiors. Creates stunning visual depth and texture with industrial matte finish.',
    features: [
      '17MM Thickness',
      'Fluted Design',
      'Charcoal Color',
      'Modern Look',
      'Textured Surface',
      '8 Years Warranty'
    ],
    specifications: {
      material: 'Premium WPC',
      thickness: '17MM',
      sizes: '8ft x 4ft, Custom lengths',
      finish: 'Industrial Matte',
      fireRating: 'Class A',
      weight: '3.8 kg/sq ft'
    },
    applications: [
      'Feature Walls',
      'Office Interiors',
      'Hotel Lobbies',
      'Retail Showrooms',
      'Conference Rooms'
    ],
    stock: 350,
    minOrder: 75,
    delivery: '5-7 business days'
  },
  {
    id: 3,
    name: 'CARRARA GLOSSY MARBLE',
    description: 'UV COATED FINISH',
    price: '₹1,599',
    unit: '/SQFT',
    label: 'NEW ARRIVAL',
    image: '/Marvelsheet.jpg',
    fullDescription: 'Luxurious Carrara white marble sheets with glossy UV coating for premium interior spaces. Perfect for creating elegant, sophisticated environments.',
    features: [
      'Glossy Finish',
      'UV Coated',
      'Scratch Resistant',
      'High Gloss',
      'Premium Quality',
      '15 Years Warranty'
    ],
    specifications: {
      material: 'UV Coated PVC',
      thickness: '3MM - 5MM',
      sizes: '8ft x 4ft, Custom sizes',
      finish: 'High Gloss Marble',
      fireRating: 'Class A',
      weight: '2.0 kg/sq ft'
    },
    applications: [
      'Walls',
      'Countertops',
      'Backsplashes',
      'Bathrooms',
      'Kitchens'
    ],
    stock: 200,
    minOrder: 25,
    delivery: '2-3 business days'
  },
  {
    id: 4,
    name: 'GEOMETRIC WAVE 3D',
    description: 'ACOUSTIC FOAM BOARD',
    price: '₹485',
    unit: '/PC',
    label: null,
    image: '/Foamsheet.jpg',
    fullDescription: 'Innovative geometric wave 3D foam boards for unique wall textures and designs. Perfect for creating statement walls with acoustic benefits.',
    features: [
      '3D Design',
      'Wave Pattern',
      'Lightweight',
      'Easy Cut',
      'Acoustic Properties',
      '3 Years Warranty'
    ],
    specifications: {
      material: 'High-Density Foam',
      thickness: '20MM - 50MM',
      sizes: '4ft x 8ft, Custom sizes',
      finish: 'Paintable, Textured',
      fireRating: 'Class B',
      weight: '0.8 kg/sq ft'
    },
    applications: [
      'Feature Walls',
      'Art Installations',
      'Exhibition Booths',
      'Acoustic Panels',
      'Creative Projects'
    ],
    stock: 1000,
    minOrder: 10,
    delivery: '1-2 business days'
  }
]

export default function BuyProduct() {
  const { productId } = useParams()
  const product = trendingProducts.find(p => p.id === parseInt(productId))
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('8ft x 4ft')
  const [showThankYou, setShowThankYou] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link href="/" className="text-yellow-600 hover:text-yellow-700 font-semibold">
            Return to Home
          </Link>
        </div>
      </div>
    )
  }

  const handleBuyNow = () => {
    // In a real application, this would integrate with a payment system
    setShowThankYou(true)
    setTimeout(() => setShowThankYou(false), 3000)
  }

  const totalPrice = product.price.replace('₹', '') * quantity

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="relative bg-white rounded-lg overflow-hidden shadow-lg">
              <div className="relative h-96">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                {product.label && (
                  <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1 text-xs font-bold rounded">
                    {product.label}
                  </div>
                )}
              </div>
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-200 rounded h-20 cursor-pointer hover:opacity-80 transition-opacity">
                  <div className="w-full h-full bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-lg text-gray-600 mb-4">{product.fullDescription}</p>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-yellow-600">{product.price}</span>
                <span className="text-lg text-gray-600">{product.unit}</span>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Features</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Material:</span>
                  <span className="font-medium">{product.specifications.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Thickness:</span>
                  <span className="font-medium">{product.specifications.thickness}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fire Rating:</span>
                  <span className="font-medium">{product.specifications.fireRating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Warranty:</span>
                  <span className="font-medium">{product.features.find(f => f.includes('Years'))}</span>
                </div>
              </div>
            </div>

            {/* Order Form */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
              
              {/* Size Selection */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Size</label>
                <select 
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
                >
                  <option>8ft x 4ft</option>
                  <option>4ft x 8ft</option>
                  <option>Custom Size</option>
                </select>
              </div>

              {/* Quantity */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity (sq ft)</label>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setQuantity(Math.max(product.minOrder, quantity - 10))}
                    className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(product.minOrder, parseInt(e.target.value)))}
                    className="w-20 text-center border border-gray-300 rounded-md py-2"
                    min={product.minOrder}
                  />
                  <button 
                    onClick={() => setQuantity(quantity + 10)}
                    className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Minimum order: {product.minOrder} sq ft</p>
              </div>

              {/* Stock Info */}
              <div className="mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Stock Available:</span>
                  <span className="text-sm font-medium text-green-600">{product.stock} sq ft</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Delivery:</span>
                  <span className="text-sm font-medium">{product.delivery}</span>
                </div>
              </div>

              {/* Total Price */}
              <div className="border-t pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total Price:</span>
                  <span className="text-2xl font-bold text-yellow-600">₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button 
                  onClick={handleBuyNow}
                  className="w-full bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
                >
                  BUY NOW
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                  ADD TO QUOTE
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex justify-center space-x-6 py-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-xs text-gray-600">Secure Payment</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                    <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-7a1 1 0 00-1-1h-3z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-600">Fast Delivery</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-xs text-gray-600">Quality Assured</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Applications */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Applications</h3>
            <div className="space-y-2">
              {product.applications.map((app, index) => (
                <div key={index} className="flex items-center">
                  <svg className="w-4 h-4 text-yellow-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 text-sm">{app}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Support</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 7V5z" />
                </svg>
                <span className="text-gray-700 text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-gray-700 text-sm">support@primedecor.com</span>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-blue-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700 text-sm">Mon-Sat: 9AM-6PM</span>
              </div>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Shipping & Returns</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <p>• Free shipping on orders above ₹10,000</p>
              <p>• 30-day return policy</p>
              <p>• Secure packaging</p>
              <p>• Insurance included</p>
              <p>• Track your order</p>
            </div>
          </div>
        </div>
      </div>

      {/* Thank You Modal */}
      {showThankYou && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-8 max-w-md mx-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Order Received!</h3>
              <p className="text-gray-600 mb-4">Thank you for your order. We'll contact you soon with payment details.</p>
              <button 
                onClick={() => setShowThankYou(false)}
                className="bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}
