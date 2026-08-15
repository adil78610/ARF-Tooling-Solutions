import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FadeInUp } from '../components/ScrollReveal';

const Projects = () => {
  const projectList = useMemo(() => [
    {
      id: 1,
      title: "The Urban Loft",
      location: "Gokul Road, Hubballi",
      desc: "A modern industrial concept featuring exposed brickwork, custom metal lighting, and an open-plan kitchen for a young professional.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=75&w=800",
      category: "Residential"
    },
    {
      id: 2,
      title: "Zen Wellness Spa",
      location: "Vidyanagar, Hubballi",
      desc: "Minimalist commercial design focusing on natural materials like bamboo and stone to create a tranquil environment for clients.",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=75&w=800",
      category: "Commercial"
    },
    {
      id: 3,
      title: "Classic Heritage Villa",
      location: "Dharwad",
      desc: "Restoration of a traditional home with a modern twist, preserving original wood carvings while adding luxury smart-home features.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=75&w=800",
      category: "Renovation"
    },
    {
      id: 4,
      title: "Corporate Tech Hub",
      location: "IT Park, Hubballi",
      desc: "Ergonomic workspace design for a software firm, featuring sound-proof pods and vibrant collaborative zones.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=75&w=800",
      category: "Office"
    }
  ], []);

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16">
          <FadeInUp>
            <h1 className="text-6xl font-black uppercase tracking-tighter text-gray-900 mb-4">
              Featured <span className="text-blue-600">Projects</span>
            </h1>
            <div className="w-20 h-1.5 bg-orange-500 mb-6"></div>
            <p className="text-xl text-gray-500 font-light leading-relaxed">
              Explore our portfolio of curated interior spaces across Hubballi-Dharwad, 
              where every project tells a unique story of craftsmanship and design.
            </p>
          </FadeInUp>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projectList.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

      </div>
    </div>
  );
};

const ProjectCard = ({ title, location, desc, image, category }) => (
  <FadeInUp>
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative h-[450px] overflow-hidden rounded-[2.5rem] mb-6 shadow-lg border border-gray-100">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 will-change-transform"
        />
        {/* Category Tag */}
        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">{category}</span>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-2">
        <div className="flex justify-between items-start mb-3">
          <div>
            <h3 className="text-3xl font-black uppercase tracking-tighter text-gray-900 group-hover:text-blue-600 transition-colors">
              {title}
            </h3>
            <p className="text-blue-500 text-xs font-bold uppercase tracking-widest">{location}</p>
          </div>
          <motion.div 
            whileHover={{ x: 5 }}
            className="text-gray-300 group-hover:text-orange-500 transition-colors"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </motion.div>
        </div>
        <p className="text-gray-500 text-lg font-light leading-relaxed max-w-xl">
          {desc}
        </p>
      </div>
    </div>
  </FadeInUp>
);

export default Projects;