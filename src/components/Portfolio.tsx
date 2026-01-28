import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';
import toast from 'react-hot-toast'; // Import toast

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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

  const portfolioItems = [
    {
      image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Platform E-commerce Kustom",
      category: "E-commerce",
      description: "Membangun platform e-commerce yang skalabel dan berkinerja tinggi untuk merek fashion.",
      liveLink: "#",
      githubLink: "#"
    },
    {
      image: "https://images.pexels.com/photos/3861972/pexels-photo-3861972.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Sistem CRM untuk Startup",
      category: "Business Solutions",
      description: "Mengembangkan sistem CRM yang intuitif untuk mengelola prospek dan hubungan pelanggan.",
      liveLink: "#",
      githubLink: "#"
    },
    {
      image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Situs Web Perusahaan B2B",
      category: "Web Design",
      description: "Merancang dan mengembangkan situs web korporat yang profesional dengan fokus pada pengalaman pengguna.",
      liveLink: "#",
      githubLink: "#"
    },
    {
      image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Strategi SEO untuk Bisnis Lokal",
      category: "Digital Marketing",
      description: "Meningkatkan peringkat pencarian organik dan lalu lintas situs web untuk bisnis lokal melalui strategi SEO.",
      liveLink: "#",
      githubLink: "#"
    },
    {
      image: "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Dashboard Analitik Pemasaran",
      category: "Data Analytics",
      description: "Membangun dashboard interaktif untuk memvisualisasikan metrik kampanye pemasaran secara real-time.",
      liveLink: "#",
      githubLink: "#"
    },
    {
      image: "https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Kampanye Iklan Media Sosial",
      category: "Social Media Marketing",
      description: "Merancang dan menjalankan kampanye iklan media sosial yang menargetkan audiens spesifik untuk meningkatkan brand awareness.",
      liveLink: "#",
      githubLink: "#"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="portfolio" className="py-20 bg-surface relative overflow-hidden">
      {/* Background glow effect */}
      <motion.div
        className="absolute top-1/4 right-0 w-72 h-72 bg-secondary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-text mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Studi</span> Kasus
          </motion.h2>
          <motion.p
            className="text-textSecondary max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Jelajahi beberapa studi kasus terbaru saya yang menampilkan keahlian saya dalam strategi dan pengembangan digital.
          </motion.p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {portfolioItems.map((item, index) => (
            <motion.div 
              key={index} 
              className="relative group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-border"
              variants={itemVariants}
              whileHover={{ y: -10 }}
            >
                <a href={item.liveLink} target="_blank" rel="noopener noreferrer" aria-label={`View live demo for ${item.title}`} title="Under Construction" onClick={showUnderConstructionToast}> {/* Add onClick here */}
              <motion.div
                className="relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              >
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover"
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient overlay */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
                
                {/* Content overlay */}
                <motion.div 
                  className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-300"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <motion.span 
                    className="text-primary text-sm font-medium mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    {item.category}
                  </motion.span>
                  <motion.h3 
                    className="text-xl font-bold mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    {item.title}
                  </motion.h3>
                  <motion.p 
                    className="text-sm text-textSecondary mb-4"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {item.description}
                  </motion.p>
                  
                  <motion.div 
                    className="flex space-x-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <motion.a
                        href={item.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View live demo for ${item.title}`}
                        title="Under Construction"
                        onClick={showUnderConstructionToast} // Add onClick handler
                      className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-secondary transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>Live Demo</span>
                    </motion.a>
                    <motion.a
                        href={item.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View GitHub repository for ${item.title}`}
                        title="Under Construction"
                        onClick={showUnderConstructionToast} // Add onClick handler
                      className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-white/30 transition-colors"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Github size={16} aria-hidden="true" />
                      <span>GitHub</span>
                    </motion.a>
                  </motion.div>
                </motion.div>
                
                {/* Floating category badge */}
                <motion.div
                  className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {item.category}
                </motion.div>
              </motion.div>
            </a>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.a
            href="#"
            title="Under Construction"
            onClick={showUnderConstructionToast} // Add onClick handler
            className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-secondary transition-colors shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Lihat Semua Studi Kasus
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
