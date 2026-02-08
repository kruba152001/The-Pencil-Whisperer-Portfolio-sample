import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Home from './components/Home';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef(null);
  
  const sections = ['home', 'gallery', 'about', 'contact'];
  
  // Handle wheel scrolling
  useEffect(() => {
    let scrollThreshold = 50; // Minimum scroll amount to trigger section change
    
    const handleWheel = (e) => {
      if (isScrolling) return;
      
      // Only prevent default if we're actually going to change sections
      const shouldScrollDown = e.deltaY > scrollThreshold && currentSection < sections.length - 1;
      const shouldScrollUp = e.deltaY < -scrollThreshold && currentSection > 0;
      
      if (shouldScrollDown || shouldScrollUp) {
        e.preventDefault();
        
        setIsScrolling(true);
        
        if (shouldScrollDown) {
          setCurrentSection(prev => prev + 1);
        } else if (shouldScrollUp) {
          setCurrentSection(prev => prev - 1);
        }
        
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
        
        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 800);
      }
    };
    
    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [currentSection, isScrolling, sections.length]);

  // Handle touch events for mobile
  useEffect(() => {
    let touchStart = 0;
    let touchEnd = 0;

    const handleTouchStart = (e) => {
      touchStart = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      if (isScrolling) return;
      
      touchEnd = e.changedTouches[0].clientY;
      const diff = touchStart - touchEnd;

      if (Math.abs(diff) > 50) {
        if (diff > 0 && currentSection < sections.length - 1) {
          // Swipe up
          setIsScrolling(true);
          setCurrentSection(prev => prev + 1);
        } else if (diff < 0 && currentSection > 0) {
          // Swipe down
          setIsScrolling(true);
          setCurrentSection(prev => prev - 1);
        }

        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 800);
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [currentSection, isScrolling, sections.length]);

  const navigateToSection = (index) => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    
    setIsScrolling(true);
    setCurrentSection(index);
    
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 800);
  };

  const sectionVariants = {
    initial: { opacity: 0, y: 50 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    },
    exit: { 
      opacity: 0, 
      y: -50,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-dark-bg">
      <Navigation 
        currentSection={currentSection} 
        onNavigate={navigateToSection}
        sections={sections}
      />
      
      <AnimatePresence mode="wait">
        {currentSection === 0 && (
          <motion.div
            key="home"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <Home onViewGallery={() => navigateToSection(1)} />
          </motion.div>
        )}
        
        {currentSection === 1 && (
          <motion.div
            key="gallery"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <Gallery />
          </motion.div>
        )}
        
        {currentSection === 2 && (
          <motion.div
            key="about"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <About />
          </motion.div>
        )}
        
        {currentSection === 3 && (
          <motion.div
            key="contact"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0"
          >
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section indicators */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
        {sections.map((section, index) => (
          <button
            key={section}
            onClick={() => navigateToSection(index)}
            className="group relative"
            aria-label={`Go to ${section} section`}
          >
            <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSection === index 
                ? 'bg-accent scale-125' 
                : 'bg-dark-border hover:bg-accent/50'
            }`} />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs uppercase tracking-widest text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-body">
              {section}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
