'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Navbar from '../../../components/Navbar'
import Footer from '../../../components/Footer'

const categories = [
  {
    id: 1,
    name: 'PVC Panel',
    category: 'PVC',
    price: '$45/sq ft',
    image: '/pvcpanel.jpg',
    description: 'Premium PVC panels offering durability, water resistance, and easy maintenance for modern interiors.',
    features: [
      '100% Waterproof',
      'Fire Retardant',
      'Termite Proof',
      'Easy Installation',
      'Low Maintenance',
      'Cost Effective'
    ],
    applications: [
      'Bathrooms',
      'Kitchens',
      'Commercial Spaces',
      'Hospitals',
      'Educational Institutions',
      'Retail Stores'
    ],
    specifications: {
      material: 'High-Quality PVC',
      thickness: '8MM - 12MM',
      sizes: '8ft x 4ft, 4ft x 8ft',
      finish: 'Matte, Glossy, Textured',
      fireRating: 'Class A',
      warranty: '10 Years',
      weight: '2.5 kg/sq ft'
    },
    benefits: [
      'Budget-friendly solution',
      'Quick installation',
      'No maintenance required',
      'Long-lasting durability',
      'Versatile designs',
      'Eco-friendly material'
    ],
    installation: {
      method: 'Adhesive or Mechanical Fixing',
      time: '2-3 hours per room',
      tools: 'Basic tools required',
      cleaning: 'Easy wipe clean'
    },
    gallery: [
      { id: 1, src: '/pvcpanel.jpg', title: 'Classic White PVC Panel', category: 'Standard' },
      { id: 2, src: '/Pvcsuperpannel.jpg', title: 'Premium PVC Panel', category: 'Premium' },
      { id: 3, src: '/PVCmoulding.jpg', title: 'PVC Moulding Panel', category: 'Decorative' },
      { id: 4, src: '/New-bg.jpg', title: 'PVC Wall Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 2, name: 'PVC Super Strong', price: '$55/sq ft', image: '/Pvcsuperpannel.jpg' },
      { id: 7, name: 'Marvel Sheet', price: '$95/sq ft', image: '/Marvelsheet.jpg' },
      { id: 3, name: 'Fluted Panel 10inch', price: '$65/sq ft', image: '/Fluttedpanel.jpg' }
    ]
  },
  {
    id: 2,
    name: 'PVC Super Strong',
    category: 'PVC',
    price: '$55/sq ft',
    image: '/Pvcsuperpannel.jpg',
    description: 'Heavy-duty PVC panels with enhanced strength for high-traffic areas and commercial applications.',
    features: [
      'Extra Strong',
      'High Impact Resistance',
      'Commercial Grade',
      'Scratch Resistant',
      'UV Protected',
      'Extended Warranty'
    ],
    applications: [
      'High Traffic Areas',
      'Shopping Malls',
      'Airports',
      'Corporate Offices',
      'Public Buildings',
      'Industrial Facilities'
    ],
    specifications: {
      material: 'Reinforced PVC',
      thickness: '12MM - 15MM',
      sizes: '8ft x 4ft, 4ft x 8ft',
      finish: 'Industrial Matte, Gloss',
      fireRating: 'Class A+',
      warranty: '15 Years',
      weight: '3.5 kg/sq ft'
    },
    benefits: [
      'Superior durability',
      'Commercial warranty',
      'High impact resistance',
      'Professional appearance',
      'Long-term investment',
      'Minimal maintenance'
    ],
    installation: {
      method: 'Mechanical Fixing Recommended',
      time: '3-4 hours per room',
      tools: 'Professional tools required',
      cleaning: 'Industrial cleaning solutions'
    },
    gallery: [
      { id: 1, src: '/Pvcsuperpannel.jpg', title: 'Super Strong PVC Panel', category: 'Premium' },
      { id: 2, src: '/pvcpanel.jpg', title: 'Standard PVC Panel', category: 'Standard' },
      { id: 3, src: '/PVCmoulding.jpg', title: 'PVC Moulding', category: 'Decorative' },
      { id: 4, src: '/img2.jpg', title: 'Commercial Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 1, name: 'PVC Panel', price: '$45/sq ft', image: '/pvcpanel.jpg' },
      { id: 5, name: 'WPC 23MM', price: '$85/sq ft', image: '/WPC23mm.jpg' },
      { id: 8, name: 'Foam Sheet', price: '$35/sq ft', image: '/Foamsheet.jpg' }
    ]
  },
  {
    id: 3,
    name: 'Fluted Panel 10inch',
    category: 'Fluted',
    price: '$65/sq ft',
    image: '/Fluttedpanel.jpg',
    description: 'Modern fluted panels with 10-inch width creating sophisticated vertical lines for contemporary interiors.',
    features: [
      'Modern Design',
      '10 Inch Width',
      'Vertical Flutes',
      'Acoustic Properties',
      'Light Reflection',
      'Premium Finish'
    ],
    applications: [
      'Feature Walls',
      'Office Interiors',
      'Hotel Lobbies',
      'Retail Showrooms',
      'Residential Living Rooms',
      'Conference Rooms'
    ],
    specifications: {
      material: 'WPC Composite',
      thickness: '10MM',
      sizes: '8ft x 4ft, Custom lengths',
      finish: 'Matte, Satin, Wood Grain',
      fireRating: 'Class A',
      warranty: '12 Years',
      weight: '4.2 kg/sq ft'
    },
    benefits: [
      'Architectural appeal',
      'Sound absorption',
      'Light diffusion',
      'Modern aesthetic',
      'Customizable patterns',
      'Premium appearance'
    ],
    installation: {
      method: 'Mechanical Fixing',
      time: '4-5 hours per room',
      tools: 'Specialized tools required',
      cleaning: 'Soft cloth cleaning'
    },
    gallery: [
      { id: 1, src: '/Fluttedpanel.jpg', title: '10 Inch Fluted Panel', category: 'Standard' },
      { id: 2, src: '/Fluted12inch.jpg', title: '12 Inch Fluted Panel', category: 'Wide' },
      { id: 3, src: '/WPC23mm.jpg', title: 'WPC Fluted Panel', category: 'WPC' },
      { id: 4, src: '/img3.jpg', title: 'Modern Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 4, name: 'Fluted Panel 12inch', price: '$75/sq ft', image: '/Fluted12inch.jpg' },
      { id: 5, name: 'WPC 23MM', price: '$85/sq ft', image: '/WPC23mm.jpg' },
      { id: 8, name: 'Foam Sheet', price: '$35/sq ft', image: '/Foamsheet.jpg' }
    ]
  },
  {
    id: 4,
    name: 'Fluted Panel 12inch',
    category: 'Fluted',
    price: '$75/sq ft',
    image: '/Fluted12inch.jpg',
    description: 'Wide fluted panels with 12-inch width creating dramatic architectural statements for luxury spaces.',
    features: [
      '12 Inch Wide Flutes',
      'Dramatic Design',
      'Luxury Finish',
      'Enhanced Acoustics',
      'Architectural Grade',
      'Custom Patterns'
    ],
    applications: [
      'Luxury Hotels',
      'Corporate Headquarters',
      'High-end Retail',
      'Museums',
      'Art Galleries',
      'Premium Residences'
    ],
    specifications: {
      material: 'Premium WPC',
      thickness: '12MM',
      sizes: '8ft x 4ft, Custom sizes',
      finish: 'Premium Matte, High Gloss',
      fireRating: 'Class A+',
      warranty: '15 Years',
      weight: '5.0 kg/sq ft'
    },
    benefits: [
      'Luxury appearance',
      'Superior acoustics',
      'Custom designs available',
      'Premium materials',
      'Extended warranty',
      'Professional installation'
    ],
    installation: {
      method: 'Professional Installation Only',
      time: '5-6 hours per room',
      tools: 'Specialized equipment required',
      cleaning: 'Professional maintenance'
    },
    gallery: [
      { id: 1, src: '/Fluted12inch.jpg', title: '12 Inch Fluted Panel', category: 'Wide' },
      { id: 2, src: '/Fluttedpanel.jpg', title: '10 Inch Fluted Panel', category: 'Standard' },
      { id: 3, src: '/WPC17mm.jpg', title: 'Charcoal Fluted Panel', category: 'Colored' },
      { id: 4, src: '/Marvelsheet.jpg', title: 'Luxury Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 3, name: 'Fluted Panel 10inch', price: '$65/sq ft', image: '/Fluttedpanel.jpg' },
      { id: 5, name: 'WPC 23MM', price: '$85/sq ft', image: '/WPC23mm.jpg' },
      { id: 1, name: 'PVC Panel', price: '$45/sq ft', image: '/pvcpanel.jpg' }
    ]
  },
  {
    id: 5,
    name: 'WPC 23MM',
    category: 'WPC',
    price: '$85/sq ft',
    image: '/WPC23mm.jpg',
    description: 'Heavy-duty 23MM WPC panels providing maximum durability and structural integrity for demanding applications.',
    features: [
      '23MM Thickness',
      'Maximum Strength',
      'Structural Grade',
      'Weather Resistant',
      'Load Bearing',
      'Industrial Grade'
    ],
    applications: [
      'Exterior Facades',
      'Industrial Buildings',
      'Warehouses',
      'Sports Facilities',
      'Transportation Hubs',
      'Infrastructure Projects'
    ],
    specifications: {
      material: 'Wood Plastic Composite',
      thickness: '23MM',
      sizes: '8ft x 4ft, Custom sizes',
      finish: 'Industrial, Textured',
      fireRating: 'Class A++',
      warranty: '20 Years',
      weight: '7.5 kg/sq ft'
    },
    benefits: [
      'Maximum durability',
      'Structural applications',
      'Weather resistance',
      'Load bearing capacity',
      'Industrial warranty',
      'Long-term performance'
    ],
    installation: {
      method: 'Structural Fixing Required',
      time: '6-8 hours per room',
      tools: 'Heavy-duty equipment required',
      cleaning: 'Industrial maintenance'
    },
    gallery: [
      { id: 1, src: '/WPC23mm.jpg', title: '23MM WPC Panel', category: 'Heavy Duty' },
      { id: 2, src: '/WPC17mm.jpg', title: '17MM WPC Panel', category: 'Standard' },
      { id: 3, src: '/Fluttedpanel.jpg', title: 'Fluted WPC Panel', category: 'Fluted' },
      { id: 4, src: '/New-bg.jpg', title: 'Exterior Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 6, name: 'WPC 17mm', price: '$75/sq ft', image: '/WPC17mm.jpg' },
      { id: 2, name: 'PVC Super Strong', price: '$55/sq ft', image: '/Pvcsuperpannel.jpg' },
      { id: 3, name: 'Fluted Panel 10inch', price: '$65/sq ft', image: '/Fluttedpanel.jpg' }
    ]
  },
  {
    id: 6,
    name: 'WPC 17mm',
    category: 'WPC',
    price: '$75/sq ft',
    image: '/WPC17mm.jpg',
    description: 'Versatile 17MM WPC panels balancing strength and aesthetics for both interior and exterior applications.',
    features: [
      '17MM Thickness',
      'Versatile Applications',
      'Balanced Design',
      'Weather Ready',
      'Cost Effective',
      'Multi-Purpose'
    ],
    applications: [
      'Interior Walls',
      'Exterior Cladding',
      'Partitions',
      'Ceilings',
      'Furniture',
      'Decorative Elements'
    ],
    specifications: {
      material: 'Standard WPC',
      thickness: '17MM',
      sizes: '8ft x 4ft, 4ft x 8ft',
      finish: 'Matte, Wood Grain, Stone',
      fireRating: 'Class A',
      warranty: '15 Years',
      weight: '6.0 kg/sq ft'
    },
    benefits: [
      'Versatile usage',
      'Balanced performance',
      'Cost-effective',
      'Weather resistant',
      'Multiple finishes',
      'Easy installation'
    ],
    installation: {
      method: 'Adhesive or Mechanical',
      time: '4-5 hours per room',
      tools: 'Standard tools required',
      cleaning: 'Regular maintenance'
    },
    gallery: [
      { id: 1, src: '/WPC17mm.jpg', title: '17MM WPC Panel', category: 'Standard' },
      { id: 2, src: '/WPC23mm.jpg', title: '23MM WPC Panel', category: 'Heavy Duty' },
      { id: 3, src: '/Fluted12inch.jpg', title: 'Fluted WPC Panel', category: 'Fluted' },
      { id: 4, src: '/img2.jpg', title: 'Versatile Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 5, name: 'WPC 23MM', price: '$85/sq ft', image: '/WPC23mm.jpg' },
      { id: 1, name: 'PVC Panel', price: '$45/sq ft', image: '/pvcpanel.jpg' },
      { id: 7, name: 'Marvel Sheet', price: '$95/sq ft', image: '/Marvelsheet.jpg' }
    ]
  },
  {
    id: 7,
    name: 'Marvel Sheet',
    category: 'Sheet',
    price: '$95/sq ft',
    image: '/Marvelsheet.jpg',
    description: 'Premium marble-look sheets with realistic patterns and luxurious finish for high-end interior design.',
    features: [
      'Marble Look',
      'Premium Quality',
      'Realistic Patterns',
      'Luxury Finish',
      'UV Coated',
      'Scratch Resistant'
    ],
    applications: [
      'Luxury Residences',
      'Hotel Interiors',
      'Corporate Offices',
      'Retail Boutiques',
      'Restaurants',
      'Spa & Wellness'
    ],
    specifications: {
      material: 'UV Coated PVC',
      thickness: '3MM - 5MM',
      sizes: '8ft x 4ft, Custom sizes',
      finish: 'High Gloss, Marble Texture',
      fireRating: 'Class A',
      warranty: '10 Years',
      weight: '2.0 kg/sq ft'
    },
    benefits: [
      'Luxury appearance',
      'Realistic marble look',
      'Easy maintenance',
      'Cost-effective vs real marble',
      'Quick installation',
      'Premium finish'
    ],
    installation: {
      method: 'Adhesive Application',
      time: '2-3 hours per room',
      tools: 'Basic tools required',
      cleaning: 'Marble cleaning products'
    },
    gallery: [
      { id: 1, src: '/Marvelsheet.jpg', title: 'Carrara White Marble', category: 'Marble' },
      { id: 2, src: '/Foamsheet.jpg', title: '3D Marble Sheet', category: '3D' },
      { id: 3, src: '/img3.jpg', title: 'Luxury Installation', category: 'Installed' },
      { id: 4, src: '/New-bg.jpg', title: 'Hotel Interior', category: 'Commercial' }
    ],
    similarProducts: [
      { id: 8, name: 'Foam Sheet', price: '$35/sq ft', image: '/Foamsheet.jpg' },
      { id: 2, name: 'PVC Super Strong', price: '$55/sq ft', image: '/Pvcsuperpannel.jpg' },
      { id: 6, name: 'WPC 17mm', price: '$75/sq ft', image: '/WPC17mm.jpg' }
    ]
  },
  {
    id: 8,
    name: 'Foam Sheet',
    category: 'Sheet',
    price: '$35/sq ft',
    image: '/Foamsheet.jpg',
    description: 'Lightweight foam sheets perfect for creative designs, acoustic solutions, and temporary installations.',
    features: [
      'Lightweight',
      'Acoustic Properties',
      'Easy to Cut',
      'Creative Designs',
      'Temporary Solutions',
      'Budget Friendly'
    ],
    applications: [
      'Art Installations',
      'Exhibition Booths',
      'Acoustic Panels',
      'Creative Projects',
      'Temporary Walls',
      'DIY Projects'
    ],
    specifications: {
      material: 'High-Density Foam',
      thickness: '20MM - 50MM',
      sizes: '4ft x 8ft, Custom sizes',
      finish: 'Paintable, Textured',
      fireRating: 'Class B',
      warranty: '3 Years',
      weight: '0.8 kg/sq ft'
    },
    benefits: [
      'Ultra lightweight',
      'Easy to handle',
      'Creative freedom',
      'Acoustic benefits',
      'Budget-friendly',
      'Quick installation'
    ],
    installation: {
      method: 'Adhesive or Mechanical',
      time: '1-2 hours per room',
      tools: 'Basic cutting tools',
      cleaning: 'Vacuum cleaning'
    },
    gallery: [
      { id: 1, src: '/Foamsheet.jpg', title: '3D Foam Sheet', category: '3D' },
      { id: 2, src: '/Marvelsheet.jpg', title: 'Marble Foam Sheet', category: 'Marble' },
      { id: 3, src: '/Wallpaper.jpg', title: 'Patterned Foam', category: 'Patterned' },
      { id: 4, src: '/img2.jpg', title: 'Creative Installation', category: 'Installed' }
    ],
    similarProducts: [
      { id: 7, name: 'Marvel Sheet', price: '$95/sq ft', image: '/Marvelsheet.jpg' },
      { id: 2, name: 'PVC Super Strong', price: '$55/sq ft', image: '/Pvcsuperpannel.jpg' },
      { id: 5, name: 'WPC 23MM', price: '$85/sq ft', image: '/WPC23mm.jpg' }
    ]
  }
]

export default function CategoryDetails() {
  const { categoryId } = useParams()
  const category = categories.find(c => c.id === parseInt(categoryId))
  
  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Category Not Found</h1>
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
      <div className="relative h-96 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${category.image}')` }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-4xl mx-auto px-4">
            <p className="text-yellow-400 text-sm font-bold tracking-widest uppercase mb-4">
              {category.category} COLLECTION
            </p>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              {category.name}
            </h1>
            <p className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
              {category.description}
            </p>
            <div className="flex items-center justify-center space-x-4">
              <span className="text-3xl font-bold text-yellow-400">{category.price}</span>
              <span className="text-white text-lg">per sq ft</span>
            </div>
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
                {category.features.map((feature, index) => (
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
                {category.applications.map((app, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-yellow-50 transition-colors">
                    <span className="text-gray-800 font-medium">{app}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery Section */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Product Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {category.gallery.map((image, index) => (
                  <div key={index} className="relative group cursor-pointer">
                    <div className="aspect-square overflow-hidden rounded-lg">
                      <img
                        src={image.src}
                        alt={image.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 rounded-lg flex items-center justify-center">
                      <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <p className="text-sm font-semibold">{image.title}</p>
                        <span className="text-xs bg-yellow-400 text-black px-2 py-1 rounded-full mt-1 inline-block">
                          {image.category}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Products */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Similar Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {category.similarProducts.map((product, index) => (
                  <div key={index} className="group cursor-pointer">
                    <div className="relative overflow-hidden rounded-lg mb-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-yellow-600">{product.price}</span>
                      <Link 
                        href={`/category/${product.id}`}
                        className="text-gray-600 hover:text-yellow-600 font-medium text-sm group-hover:text-yellow-600 transition-colors flex items-center"
                      >
                        View Details 
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Features */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose {category.name}?</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Quality Assurance</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">Premium quality materials</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">Rigorous testing standards</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-500 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">Long-term warranty support</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Excellence</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">Expert consultation services</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">Professional installation team</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">After-sales support</span>
                    </li>
                  </ul>
                </div>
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
                  <span className="text-sm text-gray-500">Material</span>
                  <p className="font-semibold text-gray-900">{category.specifications.material}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Thickness</span>
                  <p className="font-semibold text-gray-900">{category.specifications.thickness}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Sizes</span>
                  <p className="font-semibold text-gray-900">{category.specifications.sizes}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Finish</span>
                  <p className="font-semibold text-gray-900">{category.specifications.finish}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Fire Rating</span>
                  <p className="font-semibold text-gray-900">{category.specifications.fireRating}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Warranty</span>
                  <p className="font-semibold text-gray-900">{category.specifications.warranty}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Weight</span>
                  <p className="font-semibold text-gray-900">{category.specifications.weight}</p>
                </div>
              </div>
            </div>

            {/* Installation */}
            <div className="bg-yellow-50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Installation</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Method</span>
                  <p className="font-semibold text-gray-900">{category.installation.method}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Time Required</span>
                  <p className="font-semibold text-gray-900">{category.installation.time}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Tools Required</span>
                  <p className="font-semibold text-gray-900">{category.installation.tools}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Cleaning</span>
                  <p className="font-semibold text-gray-900">{category.installation.cleaning}</p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gray-900 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Ready to Order?</h3>
              <p className="text-gray-300 mb-6">Transform your space with {category.name}</p>
              <div className="space-y-3">
                <Link href="/catalog" className="block w-full bg-yellow-400 text-black text-center px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors">
                  View Full Catalog
                </Link>
                <button className="w-full border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors">
                  Get Quote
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
