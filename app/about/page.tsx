'use client';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function About() {
  const milestones = [
    { 
      year: '2012', 
      title: 'Company Founded', 
      description: 'Started with a vision to provide high-performance surfaces'
    },
    { 
      year: '2015', 
      title: 'First Major Project', 
      description: 'Completed landmark commercial project in Mumbai'
    },
    { 
      year: '2018', 
      title: 'Expansion', 
      description: 'Expanded operations to 5 major cities'
    },
    { 
      year: '2020', 
      title: 'Innovation Award', 
      description: 'Received innovation award for sustainable materials'
    },
    { 
      year: '2023', 
      title: 'Market Leader', 
      description: 'Became leading surface solutions provider in India'
    },
    { 
      year: '2024', 
      title: 'Global Reach', 
      description: 'Started international operations'
    }
  ];

  const values = [
    {
      title: 'Quality Excellence',
      description: 'We maintain the highest standards in every product and service we deliver.'
    },
    {
      title: 'Innovation',
      description: 'Continuously innovating to bring cutting-edge surface solutions to our clients.'
    },
    {
      title: 'Sustainability',
      description: 'Committed to environmentally responsible manufacturing and practices.'
    },
    {
      title: 'Customer Focus',
      description: 'Our clients success is our success - we prioritize their needs above all.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '12+', label: 'Years Experience' },
    { number: '50+', label: 'Expert Professionals' },
    { number: '15+', label: 'Cities Served' }
  ];

  const team = [
    { 
      name: 'Ravi Dubey', 
      position: 'CEO & Founder', 
      description: 'Visionary leader with 20+ years in architecture'
    }
    
  ];

  return (
    <div className="bg-[#f3f3f3] text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-10">
        <p className="text-[12px] text-gray-500 tracking-[1px] mb-6">
          HOME &nbsp;&gt; &nbsp; ABOUT &nbsp; COMPANY
        </p>

        <div className="flex items-start gap-6">
          {/* LEFT BLACK BAR */}
          <div className="w-[4px] h-[120px] bg-black"></div>

          <div>
            {/* TITLE */}
            <h1 className="text-[56px] font-bold leading-[1.05] tracking-[-1px]">
              ABOUT &nbsp;&nbsp; <br />
              <span className="text-[#f4c20d]">PRIME DECORS</span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-gray-600 text-[15px] mt-5 max-w-[520px] leading-relaxed">
              Redefining modern interiors with innovative surface solutions since 2012. Trusted by 500+ clients across India for excellence in architectural surfaces.
            </p>
          </div>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-10">
            <div className="space-y-6">
              <h2 className="text-[36px] font-bold mb-6 leading-[1.2]">
                <span className="border-b-4 border-[#f4c20d] pb-1">OUR STORY</span>
              </h2>
            
              <div className="space-y-6 text-gray-600 text-[15px] leading-relaxed">
                <p>
                  Founded in 2012, <span className="font-semibold text-black">Prime Decors</span> began with a simple mission: to revolutionize the architectural surface industry in India. Our journey started with a small team of passionate professionals who believed in the power of quality materials and innovative design.
                </p>
                <p>
                  Over the years, we've grown from a local supplier to a <span className="font-semibold text-black">nationally recognized leader</span> in surface solutions. Our commitment to excellence, combined with our deep understanding of architectural needs, has helped us complete over <span className="text-[#f4c20d] font-bold">500 successful projects</span> across the country.
                </p>
                <p>
                  Today, Prime Decors stands as a testament to what can be achieved through <span className="font-semibold text-black">dedication, innovation</span>, and an unwavering focus on customer satisfaction. We continue to push the boundaries of what's possible in surface design and functionality.
                </p>
              </div>
              
              <div className="pt-8">
                <button 
                  onClick={() => window.location.href = '/projects'}
                  className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors font-semibold cursor-pointer"
                >
                  Explore Our Projects
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative h-96 lg:h-full min-h-[500px] rounded-2xl overflow-hidden bg-gray-200">
                <div className="absolute inset-0 bg-[url('/about/primedecorabout.jpg')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm p-6 rounded-lg">
                  <div className="text-2xl font-bold text-black mb-2">12+ Years</div>
                  <div className="text-gray-600 text-sm">Of Excellence in Surface Solutions</div>
                </div>
              </div>
               
            </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold mb-6 leading-[1.2]">
            <span className="border-b-4 border-[#f4c20d] pb-1">OUR CORE VALUES</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            Our values are the foundation of everything we do, guiding our decisions and shaping our success.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-16 h-16 bg-[#f4c20d] rounded-2xl flex items-center justify-center text-white text-2xl mb-4 mx-auto shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                <span className="font-bold">✓</span>
              </div>
              <h3 className="text-xl font-bold mb-4 transition-colors duration-300 group-hover:text-[#f4c20d]">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed transition-colors duration-300 group-hover:text-gray-800">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TIMELINE ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold mb-6 leading-[1.2]">
            <span className="border-b-4 border-[#f4c20d] pb-1">OUR JOURNEY</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            From humble beginnings to industry leadership, every milestone marks our commitment to excellence.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-[#f4c20d]"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className="relative flex items-center mb-8 group transition-all duration-700">
                <div className="absolute z-10">
                  <div className={`w-20 h-20 ${index % 2 === 0 ? 'bg-[#f4c20d] shadow-2xl shadow-[#f4c20d]/50' : 'bg-gray-800 shadow-xl'} rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-all duration-500`}>
                    <span className="text-lg">{milestone.year.slice(-2)}</span>
                  </div>
                </div>
                <div className="ml-16 flex-1 bg-white p-8 rounded-lg shadow-md group-hover:shadow-lg transition-all duration-500 transform hover:scale-105">
                  <h3 className="text-xl font-bold text-black mb-3 group-hover:text-[#f4c20d] transition-colors duration-300">{milestone.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed group-hover:text-gray-800 transition-colors duration-300">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TEAM ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-10">
        <div className="border-b border-gray-300 mt-10"></div>

        <div className="text-left mb-10">
          <h2 className="text-[36px] font-bold mb-6 leading-[1.2]">
            <span className="border-b-4 border-[#f4c20d] pb-1">LEADERSHIP TEAM</span>
          </h2>
          <p className="text-gray-600 text-[15px] mt-4 max-w-[520px] leading-relaxed">
            The visionary minds behind Prime Decors' success and innovation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="relative mb-6">
                <div className={`w-32 h-32 ${member.position.includes('CEO') ? 'bg-[#f4c20d]' : 'bg-gray-700'} rounded-full mx-auto group-hover:scale-110 transition-transform duration-300 flex items-center justify-center`}>
                  {member.position.includes('CEO') && (
                    <img 
                      src="/about/ceo-icon.png" 
                      alt="CEO Icon" 
                      className="w-8 h-8 object-contain"
                    />
                  )}
                  {!member.position.includes('CEO') && (
                    <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xl font-bold">
                        {member.name.split(' ')[0][0]}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{member.name}</h3>
              <p className="text-[#f4c20d] mb-2">{member.position}</p>
              <p className="text-gray-600 leading-relaxed">{member.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-black text-center py-20 px-6">
        <h2 className="text-[36px] font-extrabold text-[#f4c20d]">
          READY TO START YOUR PROJECT?
        </h2>

        <p className="text-gray-400 mt-4 text-[14px]">
          GET A FREE CONSULTATION AND SAMPLE KIT FOR YOUR NEXT
          <br /> ARCHITECTURAL PROJECT.
        </p>
      </section>

      <Footer />
    </div>
  );
}
