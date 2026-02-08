import React from "react";
import { motion, useAnimation } from "framer-motion";
import { Instagram, ChevronRight, X } from "lucide-react";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Header = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [showModal, setShowModal] = React.useState(false);
  const controls = useAnimation();
  const scrollTimeout = React.useRef(null);
  const scrollContainerRef = React.useRef(null);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const socialLinks = [
    { name: "Instagram Portfolio", url: "https://www.instagram.com/portoka99/", icon: Instagram, accountName: "portoka99", isExternal: true },
    { name: "Instagram Personal", url: "https://www.instagram.com/okafarel/", icon: Instagram, accountName: "okafarel", isExternal: true },
    { name: "WhatsApp", url: "https://wa.me/6285161188515", icon: FaWhatsapp, accountName: "WA Me!", isExternal: true },
    { name: "LinkedIn", url: "#", icon: FaLinkedin, accountName: "Linkedin", isExternal: false },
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
              <img src="/assets/logo_oka_oke.png" alt="Okaokejoss Logo" className="w-10 h-10 mr-2 object-contain" />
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
                  href={item.isExternal ? item.url : undefined}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  onClick={(e) => {
                    if (!item.isExternal) {
                      e.preventDefault();
                      setShowModal(true);
                    }
                  }}
                  className="flex items-center space-x-2 text-textSecondary hover:text-primary transition-colors text-base md:text-lg font-medium cursor-pointer"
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

      {/* Under Construction Modal */}
      {showModal && (
        <motion.div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowModal(false)}
        >
          <motion.div
            className="bg-surface rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl border-2 border-primary/20 relative"
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-textSecondary hover:text-primary transition-colors"
            >
              <X size={24} />
            </button>

            {/* Content */}
            <div className="text-center">
              <motion.div
                className="w-20 h-20 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FaLinkedin className="text-primary text-4xl" />
              </motion.div>
              
              <h3 className="text-2xl font-bold text-text mb-3">
                Under Construction
              </h3>
              
              <p className="text-textSecondary text-base mb-6">
                LinkedIn sedang dalam pembuatan. Mohon maaf atas ketidaknyamanannya. Silakan kunjungi kembali nanti!
              </p>

              <motion.button
                onClick={() => setShowModal(false)}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-secondary transition-colors w-full"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Mengerti
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
