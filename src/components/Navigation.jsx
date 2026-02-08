import { motion } from 'framer-motion';

const Navigation = ({ currentSection, onNavigate, sections }) => {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 md:py-8"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.button
          onClick={() => onNavigate(0)}
          className="font-display text-lg md:text-xl lg:text-2xl font-bold tracking-tight text-accent hover:text-accent-light transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          THE PENCIL WHISPERER
        </motion.button>
        
        <div className="flex items-center gap-4 md:gap-8">
          {sections.map((section, index) => (
            <motion.button
              key={section}
              onClick={() => onNavigate(index)}
              className={`relative font-body text-xs md:text-sm uppercase tracking-widest transition-colors ${
                currentSection === index 
                  ? 'text-accent' 
                  : 'text-gray-400 hover:text-white'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {section}
              {currentSection === index && (
                <motion.div
                  layoutId="activeSection"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
