import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter } from 'lucide-react'; // Updated icon

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  };

  return (
    <motion.footer 
      className="bg-surface py-16 border-t border-border"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={footerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-textSecondary">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <motion.div variants={itemVariants}>
            <motion.h3 
              className="text-3xl font-extrabold text-primary tracking-tight mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Okaokejoss. {/* Personal branding */}
            </motion.h3>
            <p className="text-sm leading-relaxed">
              Membangun pengalaman digital yang inovatif dan berpusat pada pengguna.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold text-text mb-6">Tautan Cepat</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Skills', 'Services', 'Portfolio', 'Blog', 'Contact'].map((item, index) => ( // Updated nav item
                <motion.li key={index} variants={itemVariants}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className="hover:text-primary transition-colors relative group"
                  >
                    {item}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 rounded-full"></span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold text-text mb-6">Layanan</h4>
            <ul className="space-y-3">
              {['Pengembangan Web Kustom', 'Desain UI/UX Responsif', 'Pengembangan Frontend', 'Konsultasi Teknis'].map((item, index) => ( // Updated services
                <motion.li key={index} variants={itemVariants}>
                  <a href="#" className="hover:text-primary transition-colors relative group">
                    {item}
                    <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300 rounded-full"></span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-xl font-semibold text-text mb-6">Hubungi Saya</h4>
            <ul className="space-y-4">
              <motion.li className="flex items-center space-x-3" variants={itemVariants}>
                <Mail size={20} className="text-primary" />
                <span>okaokejoss99@gmail.com</span> {/* Updated email */}
              </motion.li>
              <motion.li className="flex items-center space-x-3" variants={itemVariants}>
                <Phone size={20} className="text-primary" />
                <span>+62 851-6118-8515</span> {/* Updated phone */}
              </motion.li>
              <motion.li className="flex items-start space-x-3" variants={itemVariants}>
                <MapPin size={20} className="text-primary mt-1" />
                <span>Jawa Tengah, Indonesia</span> {/* Simplified address */}
              </motion.li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="border-t border-border mt-12 pt-8 text-center text-sm"
          variants={itemVariants}
        >
          <p>&copy; {currentYear} Okaokejoss.com All rights reserved.</p> {/* Updated copyright */}
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
