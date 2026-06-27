import { useState, useEffect } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { motion } from "framer-motion";
import { getGallery } from "../api/axios";

const Gallery = () => {
  const [dbPhotos, setDbPhotos] = useState([]);
  const [index, setIndex] = useState(-1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await getGallery();
        setDbPhotos(response.data);
      } catch (error) {
        console.error("Gallery fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  if (loading) return (
    <div className="h-screen flex items-center justify-center">
      <motion.div 
        animate={{ rotate: 360 }} 
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full"
      />
    </div>
  );

  return (
    <div className="pt-32 pb-20 px-2 md:px-6 container mx-auto">
      <div className="text-center mb-10 md:mb-16">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-900 uppercase">
          Project <span className="text-blue-600">Archive</span>
        </h1>
        <p className="text-gray-400 mt-2 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em]">
          Natural Proportions — {dbPhotos.length} Designs
        </p>
      </div>

      {/* --- MOBILE-OPTIMIZED MASONRY --- */}
      {/* Humne 'columns-2' ko default rakha hai taki mobile pe 2 columns dikhein */}
      <div className="columns-2 lg:columns-3 xl:columns-4 gap-2 md:gap-6 space-y-2 md:space-y-6">
        {dbPhotos.map((img, i) => (
          <motion.div
            key={img.id}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            // Mobile pe radius thoda kam (rounded-2xl) aur desktop pe bada (md:rounded-[2.5rem])
            className="relative group break-inside-avoid rounded-2xl md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-gray-100 mb-2 md:mb-6"
          >
            <img
              src={img.src}
              alt={img.title}
              loading="lazy"
              className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Overlay: Mobile pe text thoda chota rakha hai */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-4 md:p-8">
              <p className="text-white font-bold text-xs md:text-xl translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                {img.title}
              </p>
              <div className="hidden md:flex items-center gap-2 mt-1">
                <span className="w-5 h-[1px] bg-blue-500"></span>
                <span className="text-blue-400 text-[9px] font-black uppercase tracking-widest">Full View</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Lightbox
        plugins={[Zoom]}
        zoom={{ maxZoomPixelRatio: 3 }}
        slides={dbPhotos}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        animation={{ fade: 500 }}
      />
    </div>
  );
};

export default Gallery;