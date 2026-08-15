import { useState, useEffect } from "react";

import { motion } from 'framer-motion';

import { getVideos } from "../api/axios"; // Humara service layer



const Videos = () => {

  const [videoData, setVideoData] = useState([]); // DB se aane wale videos yahan rahenge

  const [loading, setLoading] = useState(true);



  useEffect(() => {

    const fetchVideos = async () => {

      try {

        const response = await getVideos();

        setVideoData(response.data);

      } catch (error) {

        console.error("Video loading fail ho gayi bhai:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchVideos();

  }, []);



  if (loading) return <div className="pt-40 text-center font-bold">Loading Cinematic Tours...</div>;



  return (

    <div className="pt-32 pb-20 px-6 container mx-auto text-center">

      <motion.div

        initial={{ opacity: 0, y: 20 }}

        whileInView={{ opacity: 1, y: 0 }}

        viewport={{ once: true }}

        className="mb-16"

      >

        <h1 className="text-5xl font-black tracking-tighter mb-4 text-gray-900">

          CINEMATIC <span className="text-blue-600">WALKTHROUGHS</span>

        </h1>

        <p className="text-gray-500 font-medium uppercase tracking-[0.3em] text-xs">

          Visualizing your dream spaces

        </p>

      </motion.div>



      {/* Agar DB khali hai toh message dikhayega */}

      {videoData.length === 0 ? (

        <div className="text-gray-400 italic">Bhai, abhi koi video nahi hai. Admin se add karo!</div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {videoData.map((vid) => (

            <motion.div

              key={vid.id}

              initial={{ opacity: 0, scale: 0.95 }}

              whileInView={{ opacity: 1, scale: 1 }}

              viewport={{ once: true }}

              whileHover={{ y: -10 }}

              className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100 group"

            >

              <div className="relative w-full aspect-video bg-black">

                <iframe

                  src={`${vid.embed_url}?modestbranding=1&rel=0&controls=1&showinfo=0`}// Laravel DB mein 'embed_url' column hai

                  className="absolute top-0 left-0 w-full h-full"

                 

                  frameBorder="0"

                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"

                  allowFullScreen

                 

                  title={vid.title}

                />

              </div>



              <div className="p-8 text-left">

                <h3 className="text-2xl font-black text-gray-800 tracking-tight">

                  {vid.title}

                </h3>

                <div className="mt-4 flex items-center gap-3">

                  <span className="w-10 h-1 bg-blue-600 rounded-full"></span>

                  <p className="text-xs text-gray-400 font-black uppercase tracking-widest">

                    Architectural Visualization

                  </p>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      )}

    </div>

  );

};



export default Videos;