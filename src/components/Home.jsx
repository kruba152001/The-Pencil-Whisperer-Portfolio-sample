import { motion } from 'framer-motion';

const Home = ({ onViewGallery }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.4
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-surface to-dark-bg opacity-50" />
      
      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.05, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl"
      />
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-5xl"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4">
            <span className="text-white">The Pencil</span>
            <span className="text-accent block mt-2">Whisperer</span>
          </h1>
        </motion.div>
        
        <motion.p 
          variants={itemVariants}
          className="font-body text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 italic tracking-wide"
        >
          Realistic art & custom illustrations
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.button
            onClick={onViewGallery}
            className="group relative px-8 py-4 bg-accent text-dark-bg font-body text-lg uppercase tracking-widest font-semibold overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">View Gallery</span>
            <motion.div
              className="absolute inset-0 bg-accent-light"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
          
          <motion.a
            href="https://forms.gle/KXsagxQZehcYRYRy7"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-8 py-4 border-2 border-accent text-accent font-body text-lg uppercase tracking-widest font-semibold hover:bg-accent hover:text-dark-bg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Order
          </motion.a>
        </motion.div>
        
        <motion.div
          variants={itemVariants}
          className="mt-20"
        >
          <p className="text-gray-500 text-sm uppercase tracking-widest font-body mb-3">
            Scroll to explore
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-gray-600 rounded-full mx-auto relative"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1 h-3 bg-accent rounded-full absolute top-2 left-1/2 -translate-x-1/2"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Home;
