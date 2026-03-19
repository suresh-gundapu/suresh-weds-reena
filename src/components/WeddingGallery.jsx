"use client";
import { useState, useEffect } from "react";
import PhotoAlbum from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { motion, AnimatePresence } from "framer-motion";

const TABS = [
  { id: "all", label: "All Memories" },
  { id: "couples", label: "Our Best Moments" },
  { id: "solos", label: "Solo Swag" },
  { id: "friends", label: "wedding" }
];

export default function WeddingGallery() {
  const [photos, setPhotos] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [index, setIndex] = useState(-1);
  const [loading, setLoading] = useState(true);

  // API నుండి డైనమిక్ గా ఫోటోలు తెచ్చుకోవడం
  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await fetch('/api/gallery');
        const data = await res.json();
        setPhotos(data);
        setLoading(false);
      } catch (error) {
        console.error("Failed to load photos", error);
        setLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  // టాబ్స్ బట్టి ఫోటోలు ఫిల్టర్ చేయడం
  const filteredPhotos = activeTab === "all" 
    ? photos 
    : photos.filter(photo => photo.category === activeTab);

  return (
    <section className="py-24 bg-dark-bg text-white px-4 sm:px-10 min-h-screen">
      <div className="max-w-7xl mx-auto">
      {/* Title Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl sm:text-6xl font-serif text-wedding-gold mb-4">
          Capturing Eternity
        </h2>
        <div className="w-16 h-[1px] bg-wedding-gold mx-auto opacity-50 mb-4"></div>
      </motion.div>

      {/* TABS DESIGN (The Pro Touch) */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-6 mb-12">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative px-6 py-2 text-sm sm:text-base tracking-widest uppercase transition-all duration-300 ${
              activeTab === tab.id ? "text-wedding-gold font-medium" : "text-gray-400 hover:text-white"
            }`}
          >
            {tab.label}
            {/* టాబ్ కింద వచ్చే గోల్డెన్ అండర్ లైన్ యానిమేషన్ */}
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute left-0 bottom-0 w-full h-[2px] bg-wedding-gold"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Masonry Gallery Loading & Display */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-10 h-10 border-4 border-gray-600 border-t-wedding-gold rounded-full animate-spin"></div>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab} // టాబ్ మారిన ప్రతిసారి స్మూత్ గా ఫేడ్ అవ్వడానికి
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {filteredPhotos.length > 0 ? (
              <PhotoAlbum 
                layout="masonry" 
                photos={filteredPhotos} 
                onClick={({ index }) => setIndex(index)}
                columns={(width) => {
                  if (width < 640) return 2;
                  if (width < 1024) return 3;
                  return 4;
                }}
                spacing={10} 
              />
            ) : (
              <p className="text-center text-gray-500 mt-10">Photos upload chesthunnam... Please wait!</p>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Lightbox Pop-up */}
      <Lightbox
        slides={filteredPhotos}
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
      />
      </div>
    </section>
  );
}