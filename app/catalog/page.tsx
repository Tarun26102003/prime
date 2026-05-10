'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'

export default function Catalog() {
  const [activeMaterial, setActiveMaterial] = useState('')
  const [activeSpec, setActiveSpec] = useState('')
  const [priceRange, setPriceRange] = useState(2500)
  const [sortBy, setSortBy] = useState('newest')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  const products = [
    {
      id: 1,
      name: 'WPC PANEL 23MM - OAK FINISH',
      category: 'WPC LOUVER PANELS',
      price: '₹1,050',
      image: '/WPC23mm.jpg',
      badge: 'NEW ARRIVAL',
      description: 'Premium WPC panels with natural oak finish, perfect for modern architectural designs. 23MM thickness provides excellent durability.',
      specs: ['23MM Thickness', 'Oak Finish', 'Water Resistant', 'Easy Installation'],
      dimensions: '8ft x 4ft',
      warranty: '10 Years'
    },
    {
      id: 2,
      name: 'CARRARA WHITE GLOSSY PANEL',
      category: 'UV MARBLE SHEET',
      price: '₹1,599',
      image: '/Marvelsheet.jpg',
      description: 'Luxurious Carrara white marble sheets with glossy UV coating for premium interior spaces.',
      specs: ['Glossy Finish', 'UV Coated', 'Scratch Resistant', 'High Gloss'],
      dimensions: '8ft x 4ft',
      warranty: '15 Years'
    },
    {
      id: 3,
      name: 'CHARCOAL FLUTED 17MM PANEL',
      category: 'CHARCOAL LOUVERS',
      price: '₹1,880',
      image: '/WPC17mm.jpg',
      badge: 'SALE -15%',
      description: 'Modern charcoal fluted panels with 17MM thickness, ideal for contemporary interiors.',
      specs: ['17MM Thickness', 'Fluted Design', 'Charcoal Color', 'Modern Look'],
      dimensions: '8ft x 4ft',
      warranty: '8 Years'
    },
    {
      id: 4,
      name: 'WALNUT TEXTURE PVC 10 INCH',
      category: 'PVC PANELS',
      price: '₹835',
      image: '/pvcpanel.jpg',
      description: 'Classic walnut texture PVC panels with 10-inch width, perfect for traditional and modern spaces.',
      specs: ['10 Inch Width', 'Walnut Texture', 'PVC Material', 'Lightweight'],
      dimensions: '8ft x 4ft',
      warranty: '5 Years'
    },
    {
      id: 5,
      name: 'SCANDINAVIAN PINE 12MM SLATS',
      category: 'WPC LOUVER PANELS',
      price: '₹1,195',
      image: '/Fluted12inch.jpg',
      description: 'Natural Scandinavian pine design with 12MM slats for Nordic-inspired interiors.',
      specs: ['12MM Slats', 'Pine Finish', 'Scandinavian Design', 'Natural Look'],
      dimensions: '8ft x 4ft',
      warranty: '10 Years'
    },
    {
      id: 6,
      name: 'GEOMETRIC WAVE 3D FOAM',
      category: '3D FOAM BOARDS',
      price: '₹485',
      image: '/Foamsheet.jpg',
      badge: 'NEW ARRIVAL',
      description: 'Innovative geometric wave 3D foam boards for unique wall textures and designs.',
      specs: ['3D Design', 'Wave Pattern', 'Lightweight', 'Easy Cut'],
      dimensions: '4ft x 8ft',
      warranty: '3 Years'
    },
    {
      id: 7,
      name: 'PREMIUM MOULDING PANEL',
      category: 'PVC PANELS',
      price: '₹750',
      image: '/PVCmoulding.jpg',
      description: 'Premium PVC molding panels for decorative wall accents and borders.',
      specs: ['Molding Design', 'PVC Material', 'Decorative', 'Easy Install'],
      dimensions: '8ft x 4ft',
      warranty: '5 Years'
    },
    {
      id: 8,
      name: 'SUPER PVC PANEL',
      category: 'PVC PANELS',
      price: '₹920',
      image: '/Pvcsuperpannel.jpg',
      description: 'Super strength PVC panels with enhanced durability for high-traffic areas.',
      specs: ['Super Strong', 'Enhanced Durability', 'High Impact', 'Long Lasting'],
      dimensions: '8ft x 4ft',
      warranty: '7 Years'
    },
    {
      id: 9,
      name: 'FLUTED DECORATIVE PANEL',
      category: 'WPC LOUVER PANELS',
      price: '₹1,350',
      image: '/Fluttedpanel.jpg',
      badge: 'TRENDING',
      description: 'Trending fluted decorative panels with modern architectural appeal.',
      specs: ['Fluted Design', 'Decorative', 'Modern Style', 'Premium Finish'],
      dimensions: '8ft x 4ft',
      warranty: '12 Years'
    }
  ]

  const openProductDetails = (product) => {
    setSelectedProduct(product)
    setShowDetails(true)
  }

  const closeProductDetails = () => {
    setShowDetails(false)
    setTimeout(() => setSelectedProduct(null), 300)
  }

  const getFilteredAndSortedProducts = () => {
    let filtered = products

    // Filter by material
    if (activeMaterial) {
      filtered = filtered.filter(product => product.category === activeMaterial)
    }

    // Filter by spec
    if (activeSpec) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(activeSpec.toLowerCase())
      )
    }

    // Filter by price range
    if (priceRange < 5000) {
      filtered = filtered.filter(product => {
        const price = parseInt(product.price.replace('₹', '').replace('/sq ft', ''))
        return price <= priceRange
      })
    }

    // Sort products
    switch (sortBy) {
      case 'newest':
        return filtered.sort((a, b) => b.id - a.id)
      case 'low-to-high':
        return filtered.sort((a, b) => {
          const priceA = parseInt(a.price.replace('₹', '').replace('/sq ft', ''))
          const priceB = parseInt(b.price.replace('₹', '').replace('/sq ft', ''))
          return priceA - priceB
        })
      case 'high-to-low':
        return filtered.sort((a, b) => {
          const priceA = parseInt(a.price.replace('₹', '').replace('/sq ft', ''))
          const priceB = parseInt(b.price.replace('₹', '').replace('/sq ft', ''))
          return priceB - priceA
        })
      default:
        return filtered
    }
  }

  const filteredAndSortedProducts = getFilteredAndSortedProducts()

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar/>

      {/* PAGE HEADER */}
      <div className="max-w-7xl mx-auto px-6 pt-12 pb-6">
        <p className="text-sm text-gray-500 mb-2">
          HOME › PRODUCT CATALOG
        </p>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          SURFACE SOLUTIONS
        </h1>
        <p className="text-gray-600 text-lg">
          High-contrast, industrial-grade architectural finishes for modern interiors.
        </p>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-20">
        {/* FILTER SIDEBAR */}
        <div className="lg:col-span-3 order-2 lg:order-1">
          <div className="lg:sticky lg:top-24 bg-white rounded-lg p-4 sm:p-6 shadow-sm">
            <h3 className="font-bold text-gray-800 text-lg mb-6">
              FILTERS
            </h3>

            {/* MATERIAL */}
            <p className="text-sm font-semibold text-gray-600 mb-3">
              MATERIAL TYPE
            </p>
            <div className="space-y-3 mb-10">
              {['PVC WALL PANELS','WPC LOUVERS','UV MARBLE SHEETS','3D FOAM PANELS'].map((item)=>(
                <div
                  key={item}
                  onClick={()=>setActiveMaterial(item)}
                  className={`cursor-pointer px-3 sm:px-4 py-3 border text-sm flex justify-between items-center transition-all duration-200
                    ${activeMaterial===item
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-gray-700 hover:border-yellow-400 hover:bg-gray-50'
                    }`}
                >
                  <span className="text-xs sm:text-sm">{item}</span>
                  {activeMaterial===item && <span>✓</span>}
                </div>
              ))}
            </div>

            {/* SPECS */}
            <p className="text-sm font-semibold text-gray-600 mb-3">
              SPECS
            </p>
            <div className="grid grid-cols-2 gap-3 mb-10">
              {['10 INCH','12 INCH','17 MM','23 MM'].map((spec)=>(
                <div
                  key={spec}
                  onClick={()=>setActiveSpec(spec)}
                  className="text-center border bg-white py-2 text-xs sm:text-sm cursor-pointer hover:bg-yellow-400 hover:text-black transition-all duration-200"
                >
                  {spec}
                  {activeSpec===spec && <div className="w-2 h-2 bg-yellow-400 rounded-full mx-auto mt-1"></div>}
                </div>
              ))}
            </div>

            {/* PRICE */}
            <p className="text-sm font-semibold text-gray-600 mb-3">
              PRICE RANGE
            </p>
            <input
              type="range"
              min="0"
              max="5000"
              className="w-full accent-yellow-500"
              onChange={(e) => setPriceRange(e.target.value)}
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>₹0</span>
              <span>₹5,000</span>
            </div>

            {/* APPLY FILTERS BUTTON */}
            <div className="flex gap-2">
              <button className="flex-1 bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors duration-200">
                Apply Filters
              </button>
              <button 
                onClick={() => {
                  setActiveMaterial('')
                  setActiveSpec('')
                  setPriceRange(5000)
                  setSortBy('newest')
                }}
                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear All
              </button>
            </div>
          </div>
        </div>

        {/* PRODUCT AREA */}
        <div className="lg:col-span-9 order-1 lg:order-2">
          {/* SORT */}
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <p className="text-sm text-gray-600 sm:hidden">
              Showing {filteredAndSortedProducts.length} products
            </p>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border bg-white px-3 sm:px-4 py-2 text-sm text-gray-700 focus:outline-none focus:border-yellow-400"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="low-to-high">Price Low to High</option>
              <option value="high-to-low">Price High to Low</option>
            </select>
          </div>

          {/* PRODUCTS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredAndSortedProducts.map((product)=>(
              <div
                key={product.id}
                className="bg-white border hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 sm:h-64 object-cover hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <span className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-yellow-400 text-black text-xs font-bold px-2 sm:px-3 py-1 rounded-full">
                      {product.badge}
                    </span>
                  )}
                </div>

                {/* CONTENT */}
                <div className="p-3 sm:p-5">
                  <p className="text-xs text-gray-500 mb-1 uppercase tracking-wide">
                    {product.category}
                  </p>
                  <h3 className="font-semibold text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">
                    {product.name}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <span className="font-bold text-lg sm:text-xl text-gray-900">
                      {product.price}
                    </span>
                    <Link 
                        href={`/product/${product.id}`}
                        className="bg-gray-900 text-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold hover:bg-gray-800 transition-all duration-200 whitespace-nowrap flex items-center"
                        onClick={(e) => {
                          e.preventDefault()
                          console.log('Arrow button clicked for product:', product.id)
                          window.location.href = `/product/${product.id}`
                        }}
                      >
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                        DETAILS
                      </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PAGINATION */}
          <div className="flex justify-center items-center mt-10 sm:mt-14 space-x-2">
            <button className="border px-2 sm:px-3 py-2 bg-white hover:bg-gray-100 transition-colors rounded text-sm sm:text-base">
              ‹
            </button>
            <button className="px-3 sm:px-4 py-2 bg-black text-white rounded font-medium text-sm sm:text-base">
              01
            </button>
            <button className="px-3 sm:px-4 py-2 border bg-white hover:bg-gray-100 transition-colors rounded text-sm sm:text-base">
              02
            </button>
            <button className="px-3 sm:px-4 py-2 border bg-white hover:bg-gray-100 transition-colors rounded text-sm sm:text-base">
              03
            </button>
            <span className="px-2 sm:px-3 py-2 text-gray-600 text-sm sm:text-base">
              ...
            </span>
            <button className="px-3 sm:px-4 py-2 border bg-white hover:bg-gray-100 transition-colors rounded text-sm sm:text-base">
              12
            </button>
            <button className="border px-2 sm:px-3 py-2 bg-white hover:bg-gray-100 transition-colors rounded text-sm sm:text-base">
              ›
            </button>
          </div>
        </div>
      </div>

      <Footer/>

      {/* Product Details Modal */}
      {showDetails && selectedProduct && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeProductDetails}
        >
          <div 
            className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform transition-all duration-300 scale-100 opacity-100"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-64 sm:h-80 object-cover rounded-t-xl"
              />
              {selectedProduct.badge && (
                <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  {selectedProduct.badge}
                </span>
              )}
              <button
                onClick={closeProductDetails}
                className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 hover:text-black p-2 rounded-full transition-all duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Product Info */}
                <div>
                  <div className="mb-6">
                    <span className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                      {selectedProduct.category}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2 mb-4">
                      {selectedProduct.name}
                    </h2>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-3xl sm:text-4xl font-bold text-yellow-600">
                        {selectedProduct.price}
                      </span>
                      <span className="text-sm text-gray-500">per sq ft</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                    <p className="text-gray-600 leading-relaxed">
                      {selectedProduct.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Dimensions</h4>
                      <p className="text-gray-600">{selectedProduct.dimensions}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Warranty</h4>
                      <p className="text-gray-600">{selectedProduct.warranty}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-all duration-200">
                      REQUEST SAMPLE
                    </button>
                    <button className="flex-1 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200">
                      ADD TO QUOTE
                    </button>
                  </div>
                </div>

                {/* Right Column - Specifications */}
                <div>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                    <ul className="space-y-3">
                      {selectedProduct.specs.map((spec, index) => (
                        <li key={index} className="flex items-start">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full mt-1.5 mr-3 flex-shrink-0"></div>
                          <span className="text-gray-700 text-sm">{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-2">Installation & Support</h4>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li>• Professional installation recommended</li>
                      <li>• Free technical support available</li>
                      <li>• Installation guide included</li>
                      <li>• 30-day money-back guarantee</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}