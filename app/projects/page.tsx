'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// Categories
const categories = ['All Projects', 'Residential', 'Commercial', 'Industrial'];

// Project Data with descriptions
const projects = [
  { 
    id: 1, 
    src: '/Projects/balcony.jpg',
    title: 'Modern Balcony Design',
    location: 'Civil Lines, Nagpur',
    category: 'Residential',
    description: 'Elegant balcony space with premium surface materials and contemporary railing design.'
  },
  { 
    id: 2, 
    src: '/Projects/bedroom.jpg',
    title: 'Luxury Bedroom Interior',
    location: 'Ramdaspeth, Nagpur',
    category: 'Residential',
    description: 'Sophisticated bedroom featuring high-performance wall panels and premium flooring solutions.'
  },
  { 
    id: 3, 
    src: '/Projects/hall.jpg',
    title: 'Grand Hall Design',
    location: 'Sadar, Nagpur',
    category: 'Commercial',
    description: 'Spacious hall with architectural surface solutions, combining functionality with aesthetic excellence.'
  },
  { 
    id: 4, 
    src: '/Projects/kitchen.jpg',
    title: 'Modern Kitchen Space',
    location: 'Manish Nagar, Nagpur',
    category: 'Residential',
    description: 'Contemporary kitchen design with durable surface materials and innovative storage solutions.'
  },
  { 
    id: 5, 
    src: '/Projects/tv.jpg',
    title: 'Entertainment Room',
    location: 'Wardhaman Nagar, Nagpur',
    category: 'Residential',
    description: 'Stylish entertainment area with acoustic wall panels and integrated media solutions.'
  },
  { 
    id: 6, 
    src: '/Projects/frontside.jpg',
    title: 'Exterior Facade',
    location: 'MIHAN, Nagpur',
    category: 'Commercial',
    description: 'Modern exterior design with weather-resistant surface materials and architectural excellence.'
  },
  { 
    id: 7, 
    src: '/Projects/rooftop.jpg',
    title: 'Rooftop Terrace',
    location: 'Dharampeth, Nagpur',
    category: 'Residential',
    description: 'Premium rooftop space with durable surface materials perfect for outdoor entertainment.'
  },
  { 
    id: 8, 
    src: '/Projects/hall2.jpg',
    title: 'Contemporary Hall',
    location: 'Lokmat Square, Nagpur',
    category: 'Commercial',
    description: 'Modern hall design featuring sleek surface materials and minimalist architectural elements.'
  },
  { 
    id: 9, 
    src: '/Projects/balcony2.jpg',
    title: 'Urban Balcony',
    location: 'Indora, Nagpur',
    category: 'Residential',
    description: 'Compact balcony design with space-saving solutions and premium surface finishes.'
  },
];

export default function ProjectsPage() {
  const [active, setActive] = useState('All Projects');
  const router = useRouter();

  const handleProjectClick = (projectId: number) => {
    router.push(`/projects/${projectId}`);
  };

  return (
    <div className="bg-[#f3f3f3] text-black" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-10">
        <p className="text-[12px] text-gray-500 tracking-[1px] mb-6">
          HOME &nbsp; &gt; &nbsp; PROJECTS & INSPIRATION
        </p>

        <div className="flex items-start gap-6">
          {/* LEFT BLACK BAR */}
          <div className="w-[4px] h-[120px] bg-black"></div>

          <div>
            {/* TITLE */}
            <h1 className="text-[56px] font-bold leading-[1.05] tracking-[-1px]">
              PROJECT & <br />
              <span className="text-[#f4c20d]">INSPIRATION</span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-gray-600 text-[15px] mt-5 max-w-[520px] leading-relaxed">
              Explore real-world installations featuring Prime Decors' high-performance surface solutions across premium sectors.
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-b border-gray-300 mt-10"></div>

        {/* FILTER BUTTONS */}
        <div className="flex gap-4 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-6 py-2 text-[12px] tracking-[1px] border ${
                active === cat
                  ? 'bg-black text-[#f4c20d] border-black'
                  : 'bg-transparent border-gray-300 text-gray-700'
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>
      </section>

      {/* ================= GRID ================= */}
      <section className="max-w-[1200px] mx-auto px-6 pb-20">
        <div className="grid grid-cols-3 gap-8">
          {projects.map((item) => (
            <div 
              key={item.id} 
              className="group relative overflow-hidden cursor-pointer"
              onClick={() => handleProjectClick(item.id)}
            >
              <div className="relative w-full h-[300px] overflow-hidden bg-white">
                <Image
                  src={item.src}
                  alt="project"
                  fill
                  className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-95"
                />
              </div>

              {/* PROJECT INFO OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-between p-6">
                <div className="mt-auto">
                  <h3 className="text-white font-bold text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {item.location}
                  </p>
                </div>
              </div>

              {/* DEFAULT INFO (visible when not hovering) */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                <h3 className="text-white font-bold text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {item.location}
                </p>
              </div>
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

        <div className="flex justify-center gap-6 mt-10">
          <button className="bg-[#f4c20d] text-black px-10 py-3 text-[13px] font-semibold">
            REQUEST QUOTE
          </button>

          <button className="border border-[#f4c20d] text-[#f4c20d] px-10 py-3 text-[13px] font-semibold">
            DOWNLOAD CATALOG
          </button>
        </div>

        {/* YELLOW UNDERLINE */}
        <div className="w-full h-[5px] bg-[#f4c20d] mt-16"></div>
      </section>

      <Footer />
    </div>
  );
}
