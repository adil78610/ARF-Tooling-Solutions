import { useState, useEffect, useMemo } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { motion, AnimatePresence } from "framer-motion";
import { getGallery, getVideos } from "../api/axios";

const Archive = () => {
  const [view, setView] = useState("images");
  const [dbPhotos, setDbPhotos] = useState([]);
  const [videoData, setVideoData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6); // Shuruat mein 6 images
  const [index, setIndex] = useState(-1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [galleryRes, videoRes] = await Promise.all([getGallery(), getVideos()]);
        setDbPhotos(galleryRes.data);
        setVideoData(videoRes.data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Sirf utni hi images slice karni hai jitni 'visibleCount' allow kare
  const displayedPhotos = useMemo(() => {
    return dbPhotos.slice(0, visibleCount);
  }, [dbPhotos, visibleCount]);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 6); // Har click pe 6 aur images
  };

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
    <div className="pt-32 pb-20 px-4 md:px-6 container mx-auto">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-gray-900 uppercase">
          Ga<span className="text-blue-600">llery</span>
        </h1>
        
        {/* Toggle Switch */}
        <div className="flex justify-center mt-8">
          <div className="bg-gray-100 p-1.5 rounded-full flex items-center relative w-64 shadow-inner">
            <motion.div 
              animate={{ x: view === "images" ? 0 : 124 }}
              className="absolute w-32 h-10 bg-white rounded-full shadow-md"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button onClick={() => setView("images")} className={`relative z-10 w-32 py-2 text-xs font-black uppercase tracking-widest ${view === "images" ? "text-blue-600" : "text-gray-400"}`}>Images</button>
            <button onClick={() => setView("videos")} className={`relative z-10 w-32 py-2 text-xs font-black uppercase tracking-widest ${view === "videos" ? "text-blue-600" : "text-gray-400"}`}>Videos</button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative overflow-hidden min-h-[600px]">
        <AnimatePresence mode="wait">
          {view === "images" ? (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <div className="columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 md:gap-6 md:space-y-6">
                {displayedPhotos.map((img, i) => (
                  <motion.div
                    layout // Smooth rearrangement
                    key={img.id}
                    onClick={() => setIndex(i)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative group break-inside-avoid rounded-2xl md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-gray-100 mb-4 md:mb-6"
                  >
                    <img src={img.src} alt={img.title} className="w-full h-auto block transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                      <p className="text-white font-bold text-sm md:text-xl">{img.title}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* --- LOAD MORE BUTTON --- */}
              {visibleCount < dbPhotos.length && (
                <div className="flex justify-center mt-12">
                  <button 
                    onClick={loadMore}
                    className="px-10 py-4 bg-gray-900 text-white text-xs font-black uppercase tracking-widest rounded-full hover:bg-blue-600 transition-all duration-300 shadow-xl active:scale-95"
                  >
                    Load More Projects
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-4"> {/* Padding di hai taaki shadow cut na ho */}
  {videoData.map((vid) => (
    <motion.div
      key={vid.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group"
    >
      {/* Shadow Layer: Isko alag rakha hai taaki main card ke overflow se problem na ho */}
      <div className="absolute inset-0 bg-black/5 rounded-[2.5rem] blur-2xl translate-y-4 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Main Card */}
      <div className="relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-lg group-hover:shadow-2xl transition-all duration-500">
        
        {/* Video Wrapper */}
        <div className="relative w-full aspect-video bg-black">
          <iframe 
            src={`${vid.embed_url}?modestbranding=1&rel=0&controls=1`} 
            className="absolute top-0 left-0 w-full h-full" 
            frameBorder="0" 
            allowFullScreen 
            title={vid.title} 
          />
        </div>

        {/* Content Section */}
        <div className="p-8 bg-white">
          <h3 className="text-2xl font-black text-gray-800 tracking-tight lowercase">
            {vid.title}
          </h3>
          <div className="mt-4 flex items-center gap-3">
            <span className="w-10 h-1 bg-blue-600 rounded-full"></span>
            <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">
              Architectural Tour
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  ))}
</div>
          )}
        </AnimatePresence>
      </div>

      <Lightbox
        plugins={[Zoom]}
        slides={dbPhotos} // Lightbox mein saari images rahengi taki user sab swipe kar sake
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
      />
    </div>
  );
};

export default Archive;