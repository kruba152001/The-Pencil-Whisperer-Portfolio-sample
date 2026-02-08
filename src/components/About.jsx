import { motion } from 'framer-motion';
import { useRef, useEffect } from 'react';

const About = () => {
  const aboutRef = useRef(null);

  // Prevent parent scroll when scrolling inside about section
  useEffect(() => {
    const about = aboutRef.current;
    if (!about) return;

    const preventParentScroll = (e) => {
      const { scrollTop, scrollHeight, clientHeight } = about;
      const isAtTop = scrollTop === 0;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 10;

      // Allow parent scroll only when at edges
      if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
        return; // Let parent handle it
      } else {
        e.stopPropagation(); // Stop propagation to prevent parent scroll
      }
    };

    about.addEventListener('wheel', preventParentScroll, { passive: false });
    return () => about.removeEventListener('wheel', preventParentScroll);
  }, []);

  return (
    <section ref={aboutRef} className="relative w-full h-screen overflow-y-auto flex items-center px-6 py-24 md:px-12">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.h2 
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              About the Artist
            </motion.h2>
            
            <motion.div 
              className="space-y-6 font-body text-lg md:text-xl text-gray-300 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p>
                By day, Vasundara works in IT. By heart, she is an artist. She focuses on realistic 
                art and illustrations, creating detailed, expressive works that capture mood, emotion, 
                and personality.
              </p>
              
              <p>
                Her journey also includes digital art, where she mixes creativity with technical skill 
                to explore new styles and ideas.
              </p>
              
              <p>
                For Vasundara, art is a way to slow down, observe, and turn imagination into something 
                you can see and feel.
              </p>

              <motion.div 
                className="pt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <p className="text-accent uppercase tracking-widest text-sm font-semibold mb-3">
                  Specializations
                </p>
                <div className="flex flex-wrap gap-3">
                  {['Portrait Drawing', 'Charcoal Realism', 'Digital Illustration', 'Custom Commissions'].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 border border-dark-border bg-dark-surface text-gray-300 text-sm uppercase tracking-wide"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="/images/Vasu_pic.jpg"
                alt="Vasundara - The Pencil Whisperer"
                className="w-full h-full object-cover"
              />
              
              {/* Decorative frame corners */}
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-accent" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-accent" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-accent" />
            </div>

            {/* Floating accent element */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute -bottom-8 -right-8 w-32 h-32 bg-accent/10 rounded-full blur-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
