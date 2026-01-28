import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Megaphone, ShoppingCart, Target, BarChart2, FileText, Lightbulb, Brush } from 'lucide-react'; // Added Brush icon
import toast from 'react-hot-toast'; // Import toast

const Services = () => {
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

  const services = [
    {
      icon: Megaphone,
      title: "Strategi Pemasaran Digital",
      description: "Mengembangkan strategi pemasaran digital yang komprehensif untuk meningkatkan visibilitas dan konversi bisnis Anda.",
      features: ["SEO & SEM", "Media Sosial", "Email Marketing"]
    },
    {
      icon: ShoppingCart,
      title: "Pengembangan Web & E-commerce",
      description: "Membangun situs web dan platform e-commerce yang responsif, aman, dan dioptimalkan untuk penjualan.",
      features: ["React/Next.js", "Shopify/WooCommerce", "Integrasi Pembayaran"]
    },
    {
      icon: Target,
      title: "Optimasi Konversi (CRO)",
      description: "Menganalisis perilaku pengguna dan mengimplementasikan perubahan untuk meningkatkan rasio konversi situs web Anda.",
      features: ["A/B Testing", "Analisis UX", "Personalisasi"]
    },
    {
      icon: BarChart2,
      title: "Analisis Data & Pelaporan",
      description: "Mengumpulkan, menganalisis, dan menyajikan data bisnis yang relevan untuk pengambilan keputusan strategis.",
      features: ["Google Analytics", "Dashboard Kustom", "Wawasan Bisnis"]
    },
    {
      icon: FileText,
      title: "Manajemen Konten & SEO",
      description: "Mengembangkan strategi konten yang kuat dan mengoptimalkan situs web Anda untuk peringkat mesin pencari yang lebih tinggi.",
      features: ["Strategi Konten", "Keyword Research", "Optimasi On-Page"]
    },
    {
      icon: Lightbulb,
      title: "Konsultasi Strategi Digital",
      description: "Memberikan panduan ahli untuk mengembangkan dan menyempurnakan strategi digital bisnis Anda.",
      features: ["Audit Digital", "Perencanaan Roadmap", "Pelatihan Tim"]
    },
    {
      icon: Brush, // New icon for design services
      title: "Desain Grafis & Prototyping",
      description: "Menciptakan desain visual yang menarik dan fungsional untuk branding, pemasaran, dan pengembangan produk.",
      features: ["Desain Logo", "Desain Poster", "Desain Produk", "Prototyping UI/UX"]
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

  const cardVariants = {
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
    <section id="services" className="py-20 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-text mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">My</span> Service's
          </motion.h2>
          <motion.p
            className="text-textSecondary max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Solusi digital komprehensif yang disesuaikan untuk membawa ide bisnis Anda menjadi kenyataan dan mendorong pertumbuhan.
          </motion.p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="bg-surface p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center group relative overflow-hidden border border-border"
              variants={cardVariants}
              whileHover={{ y: -10 }}
            >
              {/* Background gradient on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
              />
              
              <motion.div 
                className="relative z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <service.icon size={36} className="text-white" />
                </motion.div>
                
                <motion.h3 
                  className="text-xl font-semibold text-text mb-4 group-hover:text-primary transition-colors"
                  whileHover={{ scale: 1.05 }}
                >
                  {service.title}
                </motion.h3>
                
                <motion.p 
                  className="text-textSecondary leading-relaxed mb-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.7 }}
                >
                  {service.description}
                </motion.p>
                
                <motion.div 
                  className="flex flex-wrap justify-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.9 }}
                >
                  {service.features.map((feature, featureIndex) => (
                    <motion.span
                      key={featureIndex}
                      className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full font-medium"
                      whileHover={{ scale: 1.1 }}
                    >
                      {feature}
                    </motion.span>
                  ))}
                </motion.div>
                
                <motion.a
                  href="#"
                  title="Under Construction"
                  onClick={showUnderConstructionToast} // Add onClick handler
                  className="mt-6 px-6 py-2 bg-primary text-white rounded-full hover:bg-secondary transition-colors duration-300 opacity-0 group-hover:opacity-100"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Pelajari Lebih Lanjut
                </motion.a>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
