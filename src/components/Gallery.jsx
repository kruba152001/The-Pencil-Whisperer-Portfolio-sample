import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const galleryRef = useRef(null);

  // Prevent parent scroll when scrolling inside gallery
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const preventParentScroll = (e) => {
      const { scrollTop, scrollHeight, clientHeight } = gallery;
      const isAtTop = scrollTop === 0;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;

      // Allow parent scroll only when at edges
      if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
        return; // Let parent handle it
      } else {
        e.stopPropagation(); // Stop propagation to prevent parent scroll
      }
    };

    gallery.addEventListener('wheel', preventParentScroll, { passive: false });
    return () => gallery.removeEventListener('wheel', preventParentScroll);
  }, []);

  // Real artwork images
  const artworks = [
    { id: 1, image: "/images/img1.jpeg" },
    { id: 2, image: "/images/img2.jpg" },
    { id: 3, image: "/images/img3_converted.jpg" },
    { id: 4, image: "/images/img4_converted.jpg" },
    { id: 5, image: "/images/img5.jpeg" },
    { id: 6, image: "/images/img6.jpeg" },
    { id: 7, image: "/images/img7.jpeg" },
    { id: 8, image: "/images/img8_converted.jpg" },
    { id: 9, image: "/images/img9.jpeg" },
    { id: 10, image: "/images/img10.jpeg" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section ref={galleryRef} className="relative w-full h-screen overflow-y-auto px-6 py-24 md:px-12 md:py-32">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Selected Works
          </h2>
          <p className="font-body text-lg md:text-xl text-gray-400 italic">
            A curated collection of realistic art and illustrations
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 pb-12"
        >
          {artworks.map((artwork) => (
            <motion.div
              key={artwork.id}
              variants={itemVariants}
              className="group relative aspect-square overflow-hidden bg-dark-surface cursor-pointer"
              onClick={() => setSelectedImage(artwork)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={artwork.image}
                alt={`Artwork ${artwork.id}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center transition-opacity duration-300"
              >
                <div className="text-white text-4xl font-light">+</div>
              </motion.div>

              {/* Decorative corner accent */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[90vh] cursor-default"
            >
              <img
                src={selectedImage.image}
                alt={`Artwork ${selectedImage.id}`}
                className="max-w-full max-h-[85vh] object-contain"
              />

              <motion.button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-4 -right-4 w-12 h-12 bg-accent text-dark-bg rounded-full flex items-center justify-center font-bold text-xl hover:bg-accent-light transition-colors"
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                ×
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
