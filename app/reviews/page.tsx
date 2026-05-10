'use client';

import { useState } from 'react';
import Image from 'next/image';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const testimonials = [
  {
    id: 1,
    name: 'Rahul Sharma',
    company: 'Tech Solutions Pvt Ltd',
    position: 'CEO',
    rating: 5,
    review: 'Prime Decor delivered exceptional quality PVC panels for our office renovation. The installation was smooth and the finish is exactly what we wanted. Their team was professional and the project was completed on time. Highly recommend their services for any commercial project.',
    date: '2 weeks ago',
    avatar: '/api/placeholder/100/100',
    project: 'Corporate Office Interior',
    location: 'Mumbai',
    verified: true,
    helpful: 24
  },
  {
    id: 2,
    name: 'Priya Patel',
    company: 'Luxury Homes',
    position: 'Interior Designer',
    rating: 5,
    review: 'Outstanding experience with Prime Decor! The WPC panels are incredibly durable and look premium. Their attention to detail and customer service is unmatched. We\'ve used them for multiple projects and they never disappoint.',
    date: '1 month ago',
    avatar: '/api/placeholder/100/100',
    project: 'Residential Villa',
    location: 'Delhi',
    verified: true,
    helpful: 18
  },
  {
    id: 3,
    name: 'Amit Kumar',
    company: 'Restaurant Chain',
    position: 'Operations Manager',
    rating: 4,
    review: 'Great service and quality products. The fluted panels added a modern touch to our restaurant interior. Customers love the new look! The team was cooperative and completed the work within our timeline.',
    date: '1 month ago',
    avatar: '/api/placeholder/100/100',
    project: 'Restaurant Renovation',
    location: 'Bangalore',
    verified: true,
    helpful: 15
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    company: 'Healthcare Plus',
    position: 'Facility Manager',
    rating: 5,
    review: 'Prime Decor helped us choose perfect marble sheets for our hospital. Outstanding customer service and great product quality! The hygienic surfaces were exactly what we needed for our healthcare facility.',
    date: '2 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Hospital Interior',
    location: 'Chennai',
    verified: true,
    helpful: 22
  },
  {
    id: 5,
    name: 'Vikram Singh',
    company: 'Educational Institute',
    position: 'Director',
    rating: 5,
    review: 'The PVC moulding quality is exceptional. Perfect finish and great value for money. Highly recommend for educational projects. The team understood our specific requirements and delivered accordingly.',
    date: '3 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'School Renovation',
    location: 'Pune',
    verified: true,
    helpful: 19
  },
  {
    id: 6,
    name: 'Anjali Gupta',
    company: 'Retail Brand',
    position: 'Store Manager',
    rating: 4,
    review: 'Very satisfied with foam boards. Good acoustic properties and easy to install. Perfect for our retail space. The sound quality has improved significantly after installation.',
    date: '3 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Retail Store Design',
    location: 'Hyderabad',
    verified: true,
    helpful: 12
  },
  {
    id: 7,
    name: 'Rajesh Kumar',
    company: 'Manufacturing Unit',
    position: 'Plant Manager',
    rating: 5,
    review: 'Prime Decor has been our trusted supplier for years. Consistent quality and reliable delivery. Best in the industry! Their industrial-grade surfaces are perfect for our manufacturing environment.',
    date: '4 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Factory Installation',
    location: 'Ahmedabad',
    verified: true,
    helpful: 28
  },
  {
    id: 8,
    name: 'Kavita Nair',
    company: 'Hospitality Group',
    position: 'Design Director',
    rating: 5,
    review: 'Excellent marble sheets and installation service. Our hotel guests always compliment the beautiful interiors! The luxury finish has elevated our brand image significantly.',
    date: '4 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Hotel Renovation',
    location: 'Goa',
    verified: true,
    helpful: 31
  },
  {
    id: 9,
    name: 'Sanjay Mehta',
    company: 'Real Estate Developer',
    position: 'Project Head',
    rating: 5,
    review: 'Prime Decor provides the best surface solutions for our residential projects. Quality products and professional team. They understand the real estate requirements perfectly.',
    date: '5 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Apartment Complex',
    location: 'Kolkata',
    verified: true,
    helpful: 26
  },
  {
    id: 10,
    name: 'Deepika Singh',
    company: 'Interior Design Studio',
    position: 'Lead Designer',
    rating: 4,
    review: 'Great variety of products and excellent technical support. The UV marble sheets are stunning! Their design team helped us choose the perfect materials for our client\'s project.',
    date: '6 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Showroom Design',
    location: 'Jaipur',
    verified: true,
    helpful: 17
  },
  {
    id: 11,
    name: 'Mohit Sharma',
    company: 'Construction Company',
    position: 'Site Engineer',
    rating: 5,
    review: 'Reliable supplier with consistent quality. The WPC panels have exceeded our expectations in durability. Perfect for commercial construction projects.',
    date: '6 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'Commercial Complex',
    location: 'Lucknow',
    verified: true,
    helpful: 21
  },
  {
    id: 12,
    name: 'Neha Patel',
    company: 'Educational Trust',
    position: 'Administrator',
    rating: 5,
    review: 'Perfect foam boards for our school. Excellent acoustic properties and student safety compliance. The installation was smooth and the results are fantastic!',
    date: '7 months ago',
    avatar: '/api/placeholder/100/100',
    project: 'School Auditorium',
    location: 'Indore',
    verified: true,
    helpful: 23
  }
];

export default function Reviews() {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTestimonials = testimonials.filter(testimonial => {
    const matchesFilter = filter === 'all' || testimonial.rating === parseInt(filter);
    const matchesSearch = testimonial.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testimonial.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testimonial.review.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedTestimonials = [...filteredTestimonials].sort((a, b) => {
    if (sortBy === 'recent') {
      return 0; // Keep original order (most recent first)
    }
    if (sortBy === 'rating-high') {
      return b.rating - a.rating;
    }
    if (sortBy === 'rating-low') {
      return a.rating - b.rating;
    }
    if (sortBy === 'helpful') {
      return b.helpful - a.helpful;
    }
    return 0;
  });

  const averageRating = testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length;
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: testimonials.filter(t => t.rating === rating).length,
    percentage: (testimonials.filter(t => t.rating === rating).length / testimonials.length) * 100
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-transparent"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-yellow-400/20 text-yellow-400 rounded-full text-sm font-semibold tracking-wider uppercase mb-4">
              Client Testimonials
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            What Our
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600"> Clients</span>
            Say
          </h1>
          
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Discover why industry leaders trust Prime Decor for their premium surface solutions. 
            Real experiences from real projects across India.
          </p>
          
          {/* Premium Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">{testimonials.length}+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Happy Clients</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="flex items-center justify-center mb-2">
                <span className="text-4xl md:text-5xl font-bold text-white mr-2">{averageRating.toFixed(1)}</span>
                <div className="flex flex-col">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(averageRating) ? 'text-yellow-400' : 'text-gray-600'} transition-all duration-300`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462a1 1 0 00.95-.69l1.07-3.292c.3-.921-.603-.921-1.902 0l-1.07 3.292a1 1 0 00-.95.69H8.954a1 1 0 00-.95-.69l-1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Average Rating</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">15+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400 text-sm uppercase tracking-wider">Projects Completed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Rating Distribution */}
      <section className="py-16 bg-gradient-to-r from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">Client Satisfaction Metrics</h3>
              <p className="text-gray-600">Detailed breakdown of our client ratings and feedback</p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              {ratingDistribution.map(({ rating, count, percentage }) => (
                <div key={rating} className="flex items-center mb-4 last:mb-0">
                  <div className="flex items-center w-24">
                    <span className="text-lg font-semibold text-gray-700 mr-2">{rating}</span>
                    <div className="flex">
                      {[...Array(1)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400 transition-all duration-300 hover:scale-110"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462a1 1 0 00.95-.69l1.07-3.292c.3-.921-.603-.921-1.902 0l-1.07 3.292a1 1 0 00-.95.69H8.954a1 1 0 00-.95-.69l-1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 mx-6">
                    <div className="relative">
                      <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-1000 ease-out relative"
                          style={{ width: `${percentage}%` }}
                        >
                          <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-20 text-right">
                    <span className="text-lg font-bold text-gray-900">{count}</span>
                    <span className="text-sm text-gray-500 ml-1">({percentage.toFixed(0)}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Search Controls */}
      <section className="py-16 bg-gradient-to-r from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
              {/* Search */}
              <div className="flex-1 max-w-lg">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <input
                    type="text"
                    placeholder="Search reviews by name, company, or content..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-300 text-gray-900 placeholder-gray-500"
                  />
                  <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-yellow-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Filter and Sort */}
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative group">
                  <select 
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="appearance-none bg-white border-2 border-gray-200 rounded-xl px-6 py-4 pr-12 focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-300 text-gray-900 cursor-pointer hover:border-gray-300"
                  >
                    <option value="all">⭐ All Ratings</option>
                    <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                    <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                    <option value="3">⭐⭐⭐ 3 Stars</option>
                    <option value="2">⭐⭐ 2 Stars</option>
                    <option value="1">⭐ 1 Star</option>
                  </select>
                  <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>

                <div className="relative group">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-white border-2 border-gray-200 rounded-xl px-6 py-4 pr-12 focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 transition-all duration-300 text-gray-900 cursor-pointer hover:border-gray-300"
                  >
                    <option value="recent">🕒 Most Recent</option>
                    <option value="rating-high">⭐ Highest Rating</option>
                    <option value="rating-low">⭐ Lowest Rating</option>
                    <option value="helpful">👍 Most Helpful</option>
                  </select>
                  <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Client Testimonials
              </h2>
              <p className="text-xl text-gray-600">
                {filteredTestimonials.length} of {testimonials.length} reviews
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedTestimonials.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-yellow-200 relative"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Card Header Gradient */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Review Header */}
                  <div className="p-8 border-b border-gray-100">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center">
                        {/* Avatar */}
                        <div className="relative">
                          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full mr-4 flex items-center justify-center shadow-lg">
                            <span className="text-white text-xl font-bold">
                              {testimonial.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          {/* Verified Badge */}
                          {testimonial.verified && (
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
                              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                          )}
                        </div>
                        
                        {/* Client Info */}
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-yellow-600 transition-colors duration-300">
                            {testimonial.name}
                          </h3>
                          <p className="text-sm text-gray-600 font-medium mb-1">
                            {testimonial.position}
                          </p>
                          <p className="text-xs text-gray-500 mb-2">
                            {testimonial.company}
                          </p>
                          <div className="flex items-center text-xs text-gray-400">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {testimonial.location}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Star Rating */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className="relative transition-all duration-300 transform hover:scale-110"
                            >
                              <svg
                                className={`w-6 h-6 ${
                                  i < testimonial.rating 
                                    ? 'text-yellow-400 drop-shadow-sm' 
                                    : 'text-gray-300'
                                } transition-all duration-300`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462a1 1 0 00.95-.69l1.07-3.292c.3-.921-.603-.921-1.902 0l-1.07 3.292a1 1 0 00-.95.69H8.954a1 1 0 00-.95-.69l-1.07-3.292z" />
                              </svg>
                              {i < testimonial.rating && (
                                <div className="absolute inset-0 bg-yellow-400 opacity-30 blur-sm animate-pulse"></div>
                              )}
                            </div>
                          ))}
                        </div>
                        <span className="ml-3 text-lg font-bold text-gray-900">
                          {testimonial.rating}.0
                        </span>
                      </div>
                      
                      {/* Project Tag */}
                      <div className="bg-yellow-50 px-3 py-1 rounded-full">
                        <span className="text-xs font-semibold text-yellow-700">
                          {testimonial.project}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="p-8">
                    <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                      "{testimonial.review}"
                    </blockquote>
                    
                    {/* Review Footer */}
                    <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                      <div className="flex items-center text-sm text-gray-500">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {testimonial.date}
                      </div>
                      
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors duration-300 font-medium text-sm">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                          </svg>
                          Helpful ({testimonial.helpful})
                        </button>
                        <button className="px-4 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors duration-300 font-medium text-sm">
                          Share
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-16">
              <button className="group bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-8 py-4 rounded-xl font-semibold hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 transform hover:scale-105 hover:shadow-xl relative overflow-hidden">
                <span className="relative z-10">Load More Reviews</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join our satisfied clients and experience the Prime Decor difference for your next project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/catalog"
              className="bg-white text-black px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-block"
            >
              Browse Products
            </a>
            <a 
              href="/contact"
              className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors duration-200 inline-block"
            >
              Get Quote
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
