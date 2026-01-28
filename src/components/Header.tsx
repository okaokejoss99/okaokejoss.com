import React from "react";
import { motion, useAnimation } from "framer-motion";
import { Instagram, ChevronRight } from "lucide-react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Header = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const controls = useAnimation();
  const scrollTimeout = React.useRef(null);
  const scrollContainerRef = React.useRef(null);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const socialLinks = [
    { name: "Instagram Portfolio", url: "https://www.instagram.com/portoka99/", icon: Instagram, accountName: "portoka99" },
    { name: "Instagram Personal", url: "https://www.instagram.com/oka.farel/", icon: Instagram, accountName: "oka.farel" },
    { name: "WhatsApp", url: "https://wa.me/6285161188515", icon: FaWhatsapp, accountName: "WA Me!" },
    { name: "LinkedIn", url: "https://id.linkedin.com/in/oka-farel", icon: FaLinkedin, accountName: "Linkedin" },
  ];

  const repeatedLinks = Array(5).fill(socialLinks).flat();

  const startInfiniteScroll = async () => {
    while (true) {
      await controls.start({
        x: "-50%",
        transition: { duration: 25, ease: "linear" },
      });
      await controls.set({ x: "0%" }); // reset tanpa animasi
    }
  };

  React.useEffect(() => {
    startInfiniteScroll();
  }, [controls]);

  const pauseScroll = () => {
    controls.stop();
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
  };

  const resumeScroll = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      startInfiniteScroll();
    }, 1000); // lanjut setelah 3 detik
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-surface/90 backdrop-blur-lg shadow-xl" : "bg-transparent"
      } py-3`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <motion.h1
              className="text-3xl font-extrabold text-primary tracking-tight cursor-pointer flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <img src="https://i.imgur.com/sI8nfH2.jpeg" alt="Okaokejoss Logo" className="w-8 h-8 mr-2" />
              <span className="hidden sm:block">Okaokejoss</span>
            </motion.h1>
          </div>

          {/* Infinite Scroll + Scrollable Manual */}
          <div
            ref={scrollContainerRef}
            className="relative overflow-x-auto scrollbar-hide flex-1 mx-4 cursor-grab active:cursor-grabbing"
            onMouseEnter={pauseScroll}
            onMouseLeave={resumeScroll}
            onScroll={() => {
              pauseScroll();
              resumeScroll();
            }}
          >
            <motion.div className="flex space-x-6 min-w-max" animate={controls}>
              {repeatedLinks.map((item, index) => (
                <motion.a
                  key={`${item.name}-${index}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-textSecondary hover:text-primary transition-colors text-base md:text-lg font-medium"
                  whileHover={{ scale: 1.05 }}
                >
                  <item.icon size={22} className="flex-shrink-0" />
                  <span>{item.accountName}</span>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Icon kanan hanya untuk mobile */}
          <motion.div
            className="flex items-center justify-center lg:hidden"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            whileHover={{ scale: 1.2 }}
          >
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
            >
              <ChevronRight className="text-primary w-8 h-8 cursor-pointer" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
