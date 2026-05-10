'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';

// Project data with descriptions and client reviews
const projectData = [
  { 
    id: 1, 
    src: '/Projects/balcony.jpg',
    title: 'Modern Balcony Design',
    location: 'Civil Lines, Nagpur',
    category: 'Residential',
    description: 'Elegant balcony space with premium surface materials and contemporary railing design, perfect for urban living.',
    fullDescription: 'This stunning balcony design showcases our premium surface solutions with elegant composite decking and modern glass railings. The space is optimized for both comfort and durability, featuring UV-resistant materials that withstand extreme weather conditions. The design incorporates smart drainage solutions and integrated lighting for evening ambiance.',
    year: '2024',
    area: '250 sq. ft.',
    duration: '3 weeks',
    clientReview: {
      name: 'Rajesh Sharma',
      company: 'Civil Lines Residences',
      rating: 5,
      review: 'Absolutely outstanding work! The balcony transformation exceeded our expectations. Prime Decors team was professional, timely, and the quality of materials used is exceptional. Highly recommend!'
    }
  },
  { 
    id: 2, 
    src: '/Projects/bedroom.jpg',
    title: 'Luxury Bedroom Interior',
    location: 'Ramdaspeth, Nagpur',
    category: 'Residential',
    description: 'Sophisticated bedroom featuring high-performance wall panels and premium flooring solutions for ultimate comfort.',
    fullDescription: 'A master bedroom transformation featuring our acoustic wall panels and premium hardwood flooring. The design incorporates soundproofing technology and climate-appropriate materials for optimal comfort. Custom lighting and smart home integration complete this luxurious space, creating a perfect retreat for relaxation.',
    year: '2024',
    area: '180 sq. ft.',
    duration: '4 weeks',
    clientReview: {
      name: 'Priya Patel',
      company: 'Private Residence',
      rating: 5,
      review: 'The bedroom looks absolutely stunning! The acoustic panels work wonders, and the flooring is of premium quality. The team was very professional and completed the project on time. Very satisfied!'
    }
  },
  { 
    id: 3, 
    src: '/Projects/hall.jpg',
    title: 'Grand Hall Design',
    location: 'Sadar, Nagpur',
    category: 'Commercial',
    description: 'Spacious hall with architectural surface solutions, combining functionality with aesthetic excellence.',
    fullDescription: 'This grand hall features our premium marble flooring and decorative wall panels. The space was designed to accommodate large gatherings while maintaining thermal efficiency. The project includes custom ceiling work and integrated audio-visual systems, creating an impressive space for both formal and casual events.',
    year: '2023',
    area: '850 sq. ft.',
    duration: '6 weeks',
    clientReview: {
      name: 'Amit Kumar',
      company: 'Sadar Business Center',
      rating: 5,
      review: 'Excellent work on our commercial hall! The marble flooring is top-notch and the wall panels give it a very premium look. Prime Decors delivered exactly what they promised. Great team!'
    }
  },
  { 
    id: 4, 
    src: '/Projects/kitchen.jpg',
    title: 'Modern Kitchen Space',
    location: 'Manish Nagar, Nagpur',
    category: 'Residential',
    description: 'Contemporary kitchen design with durable surface materials and innovative storage solutions.',
    fullDescription: 'A complete kitchen renovation featuring quartz countertops and custom cabinetry. The design maximizes space efficiency while incorporating materials resistant to humidity and heat. Smart appliances and LED lighting enhance functionality, creating a perfect blend of style and practicality for modern living.',
    year: '2024',
    area: '120 sq. ft.',
    duration: '5 weeks',
    clientReview: {
      name: 'Anita Deshmukh',
      company: 'Manish Nagar Home',
      rating: 4,
      review: 'Very happy with our new kitchen! The quartz countertops are beautiful and the storage solutions are very practical. The team was professional and completed the work within the promised timeframe.'
    }
  },
  { 
    id: 5, 
    src: '/Projects/tv.jpg',
    title: 'Entertainment Room',
    location: 'Wardhaman Nagar, Nagpur',
    category: 'Residential',
    description: 'Stylish entertainment area with acoustic wall panels and integrated media solutions.',
    fullDescription: 'This entertainment room features our acoustic wall panels and custom media wall. The space is designed for optimal sound quality while maintaining aesthetic appeal. Temperature-resistant materials ensure comfort throughout seasonal changes, making it perfect for movie nights and gatherings.',
    year: '2023',
    area: '200 sq. ft.',
    duration: '3 weeks',
    clientReview: {
      name: 'Vikram Singh',
      company: 'Wardhaman Nagar Residence',
      rating: 5,
      review: 'The acoustic panels work amazingly well! Our entertainment room is now perfect for movie nights. The team was very professional and the quality of work is exceptional. Thank you Prime Decors!'
    }
  },
  { 
    id: 6, 
    src: '/Projects/frontside.jpg',
    title: 'Exterior Facade',
    location: 'MIHAN, Nagpur',
    category: 'Commercial',
    description: 'Modern exterior design with weather-resistant surface materials and architectural excellence.',
    fullDescription: 'A striking exterior facade featuring our weather-resistant composite panels and modern glass elements. The design prioritizes energy efficiency and durability against extreme weather. LED accent lighting and sustainable materials complete this contemporary look, enhancing the building curb appeal.',
    year: '2024',
    area: '1500 sq. ft.',
    duration: '8 weeks',
    clientReview: {
      name: 'Sanjay Mehta',
      company: 'MIHAN Industrial Park',
      rating: 5,
      review: 'Outstanding exterior work! The facade transformation has completely enhanced our building appearance. The weather-resistant materials are perfect for our industrial location. Highly professional team!'
    }
  },
  { 
    id: 7, 
    src: '/Projects/rooftop.jpg',
    title: 'Rooftop Terrace',
    location: 'Dharampeth, Nagpur',
    category: 'Residential',
    description: 'Premium rooftop space with durable surface materials perfect for outdoor entertainment.',
    fullDescription: 'This luxurious rooftop terrace features our premium decking and weather-proof surface materials. The design includes a pergola, outdoor kitchen, and seating areas perfect for entertaining. Materials selected specifically for monsoon season and summer heat ensure year-round usability.',
    year: '2024',
    area: '600 sq. ft.',
    duration: '4 weeks',
    clientReview: {
      name: 'Kavita Reddy',
      company: 'Dharampeth Heights',
      rating: 5,
      review: 'Our rooftop terrace is absolutely beautiful! The decking material is excellent and has withstood the monsoon season perfectly. Prime Decors team did an amazing job with the design and execution.'
    }
  },
  { 
    id: 8, 
    src: '/Projects/hall2.jpg',
    title: 'Contemporary Hall',
    location: 'Lokmat Square, Nagpur',
    category: 'Commercial',
    description: 'Modern hall design featuring sleek surface materials and minimalist architectural elements.',
    fullDescription: 'A contemporary hall space showcasing our minimalist design philosophy with premium materials. The space features polished concrete floors, custom wall treatments, and integrated lighting. Climate control systems ensure year-round comfort for various activities and events.',
    year: '2023',
    area: '450 sq. ft.',
    duration: '5 weeks',
    clientReview: {
      name: 'Rohit Verma',
      company: 'Lokmat Square Complex',
      rating: 4,
      review: 'Very professional work on our commercial hall. The minimalist design is exactly what we wanted. The team completed the project on time and the quality is excellent.'
    }
  },
  { 
    id: 9, 
    src: '/Projects/balcony2.jpg',
    title: 'Urban Balcony',
    location: 'Indora, Nagpur',
    category: 'Residential',
    description: 'Compact balcony design with space-saving solutions and premium surface finishes.',
    fullDescription: 'This compact balcony demonstrates our space-saving solutions with foldable elements and vertical gardening. The materials are specifically chosen for urban environments, featuring low-maintenance surfaces and built-in storage. Perfect for city living with maximum functionality.',
    year: '2024',
    area: '80 sq. ft.',
    duration: '2 weeks',
    clientReview: {
      name: 'Neha Joshi',
      company: 'Indora Apartments',
      rating: 5,
      review: 'Perfect solution for our small balcony! The space-saving design is brilliant and the materials are top quality. Prime Decors team completed the work quickly and efficiently. Very impressed!'
    }
  }
];

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const resolvedParams = await params;
  const project = projectData.find(p => p.id === parseInt(resolvedParams.id));

  if (!project) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <button 
            onClick={() => router.push('/projects')}
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition-colors"
          >
            Back to Projects
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <Navbar />

      {/* HERO SECTION WITH FULL HD IMAGE */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <Image
            src={project.src}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        {/* PROJECT TITLE OVERLAY */}
        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <div className="max-w-4xl mx-auto px-6">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              {project.title}
            </h1>
            <div className="flex items-center justify-center gap-4 text-white/90 text-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {project.location}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-12">
          {/* MAIN CONTENT */}
          <div className="md:col-span-2">
            <div className="text-gray-600 text-lg leading-relaxed mb-8">
              {project.fullDescription}
            </div>

            {/* PROJECT SPECIFICATIONS */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-bold mb-6">Specifications</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-gray-500 mb-2">Category</h4>
                  <p className="text-lg">{project.category}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-500 mb-2">Year</h4>
                  <p className="text-lg">{project.year}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-500 mb-2">Area</h4>
                  <p className="text-lg">{project.area}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-500 mb-2">Duration</h4>
                  <p className="text-lg">{project.duration}</p>
                </div>
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <div>
            <div className="sticky top-8">
              <div className="bg-black text-white p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Interested in this project?</h3>
                <p className="text-gray-300 mb-6">
                  Get a free consultation for your next architectural project.
                </p>
                
                <div className="space-y-4">
                  <button className="w-full bg-[#f4c20d] text-black px-6 py-3 font-semibold hover:bg-yellow-400 transition-colors">
                    REQUEST QUOTE
                  </button>
                  <button className="w-full border border-white text-white px-6 py-3 font-semibold hover:bg-white hover:text-black transition-colors">
                    SIMILAR PROJECTS
                  </button>
                </div>
              </div>

              {/* LOCATION INFO */}
              <div className="mt-8 p-6 border border-gray-200 rounded-lg">
                <h4 className="font-bold mb-4">Project Location</h4>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#f4c20d] mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-semibold">{project.location}</p>
                    <p className="text-sm text-gray-600 mt-1">Maharashtra, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT REVIEW SECTION */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">Client Review</h2>
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="flex items-start gap-6 mb-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-[#f4c20d] rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-xl">
                    {project.clientReview.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{project.clientReview.name}</h3>
                  <span className="text-gray-500 text-sm">• {project.clientReview.company}</span>
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(project.clientReview.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-[#f4c20d]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-lg leading-relaxed italic">
                  "{project.clientReview.review}"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PROJECTS */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-12">Related Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projectData
              .filter(p => p.category === project.category && p.id !== project.id)
              .slice(0, 3)
              .map(relatedProject => (
                <div 
                  key={relatedProject.id}
                  className="group cursor-pointer"
                  onClick={() => router.push(`/projects/${relatedProject.id}`)}
                >
                  <div className="relative w-full h-64 overflow-hidden rounded-lg">
                    <Image
                      src={relatedProject.src}
                      alt={relatedProject.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-4 font-bold text-lg">{relatedProject.title}</h3>
                  <p className="text-gray-600 text-sm mt-1">{relatedProject.location}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
