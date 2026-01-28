import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast'; // Import toast

const Hero = () => {
  const showUnderConstructionToast = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default link behavior
    toast.info("Under Construction", {
      style: {
        background: '#262626',
        color: '#FFFFFF',
      },
      iconTheme: {
        primary: '#9E7FFF',
        secondary: '#FFFFFF',
      },
    });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-background text-text overflow-hidden py-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl"
          animate={{
            y: [0, -50, 0],
            x: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/10 rounded-full mix-blend-screen filter blur-3xl"
          animate={{
            y: [0, 50, 0],
            x: [0, -50, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full mix-blend-screen filter blur-3xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-text mb-8 leading-tight tracking-tight"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            className="inline-block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Halo, Saya Oka Farel Evansyah, A.Md.Kom., CDM., CT.
          </motion.span>{" "}
          <br className="hidden sm:block" />
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, rotateX: -90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Membangun Strategi Digital yang Berdampak.
          </motion.span>
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-textSecondary max-w-4xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
        >
          Seorang ahli strategi digital dan pengembang yang bersemangat, berfokus pada penciptaan solusi inovatif 
          yang mendorong pertumbuhan bisnis. Mari kita wujudkan visi digital Anda.
        </motion.p>

        <motion.div
          // On mobile, display buttons in a 2-column grid. On small screens and up, display as a flex row.
          className="grid grid-cols-2 gap-6 max-w-xs mx-auto sm:flex sm:flex-row sm:justify-center sm:items-center sm:max-w-none sm:mx-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <motion.a
            href="#"
            title="Under Construction"
            onClick={showUnderConstructionToast} // Add onClick handler
            className="bg-primary text-white px-10 py-4 rounded-xl font-semibold text-lg hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Lihat Studi Kasus
          </motion.a>
          <motion.a
            href="#"
            title="Under Construction"
            onClick={showUnderConstructionToast} // Add onClick handler
            className="border-2 border-border text-text px-10 py-4 rounded-xl font-semibold text-lg hover:bg-surface hover:border-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Hubungi Saya
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={36} className="text-textSecondary/60 animate-bounce" />
      </motion.div>
    </section>
  );
};

export default Hero;
