import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Megaphone, ShoppingCart, Target, BarChart2, FileText, Lightbulb } from 'lucide-react';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Lightbulb,
      title: "Digital Marketing Consultant",
      description: "Membantu bisnis merancang, mengevaluasi, dan mengoptimalkan strategi pemasaran digital berbasis data, funnel, dan performa untuk pertumbuhan bisnis yang terukur.",
      features: [
        "Digital Business Strategy",
        "Marketing Funnel Strategy",
        "SEO & SEM Strategy",
        "Performance Evaluation",
        "Market Research & Analysis",
        "Stakeholder Communication"
      ]
    },
    {
      icon: Target,
      title: "Digital Marketing Execution",
      description: "Mengeksekusi proyek digital marketing dari awal hingga selesai dengan implementasi kampanye, optimasi konversi, dan tracking performa yang komprehensif.",
      features: [
        "SEO & Google Ads Implementation",
        "Social Media Marketing & Ads",
        "Email Marketing Campaign",
        "E-Commerce Optimization",
        "Content Marketing",
        "Analytics & Reporting"
      ]
    },
    {
      icon: BarChart2,
      title: "Digital Project Takeover",
      description: "Mengambil alih dan memperbaiki proyek digital yang bermasalah atau tidak optimal melalui audit menyeluruh, fixing issues, dan performance recovery strategy.",
      features: [
        "Digital Marketing Audit",
        "SEO & SEM Performance Audit",
        "Conversion Funnel Fix",
        "Campaign Optimization",
        "Analytics Issue Resolution",
        "Performance Recovery"
      ]
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce & Marketplace Strategy",
      description: "Mengembangkan strategi e-commerce dan marketplace yang efektif untuk meningkatkan penjualan, optimasi produk, dan customer acquisition.",
      features: [
        "E-Commerce Optimization",
        "Marketplace Strategy",
        "Product Listing Optimization",
        "Conversion Rate Optimization",
        "Customer Journey Mapping"
      ]
    },
    {
      icon: Megaphone,
      title: "Integrated Marketing Strategy",
      description: "Merancang strategi pemasaran terintegrasi yang menggabungkan pendekatan offline dan digital untuk mencapai target bisnis secara holistik.",
      features: [
        "Offline & Digital Integration",
        "Brand Strategy",
        "Multi-Channel Marketing",
        "Customer Acquisition Strategy",
        "Marketing Planning"
      ]
    },
    {
      icon: FileText,
      title: "Business Development Consulting",
      description: "Memberikan konsultasi strategis untuk pengembangan bisnis, ekspansi pasar, dan peningkatan profitabilitas melalui analisis mendalam dan perencanaan strategis.",
      features: [
        "Business Strategy Planning",
        "Market Analysis",
        "Competitive Analysis",
        "Growth Strategy",
        "Risk Assessment"
      ]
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
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
