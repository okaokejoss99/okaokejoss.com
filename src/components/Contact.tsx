import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Phone, Mail, MapPin, Linkedin, Github, Twitter } from 'lucide-react'; // Updated icon

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // State untuk menyimpan nilai form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Handler untuk update form data
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  // Handler untuk submit form
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validasi form
    if (!formData.name || !formData.email || !formData.message) {
      alert('Mohon lengkapi semua field!');
      return;
    }

    // Validasi email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Format email tidak valid!');
      return;
    }

    // Proses submit (misalnya kirim ke API)
    console.log('Form submitted:', formData);
    alert('Pesan berhasil dikirim!');
    
    // Reset form setelah berhasil submit
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  const formItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        delay: 0.5,
      },
    },
  };

  return (
    <section id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Background glow effect */}
      <motion.div
        className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-0 w-72 h-72 bg-secondary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-text mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Contact</span> Me!
          </h2>
          <p className="text-lg text-textSecondary max-w-2xl mx-auto">
            Saya ingin mendengar dari Anda. Apakah Anda memiliki proyek baru, pertanyaan, 
            atau hanya ingin menyapa, jangan ragu untuk menghubungi saya.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Contact Form */}
          <motion.div className="bg-surface p-8 md:p-10 rounded-2xl shadow-lg border border-border" variants={formItemVariants}>
            <h3 className="text-2xl font-bold text-text mb-6">Kirim Pesan kepada Saya</h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <motion.div variants={itemVariants}>
                <label htmlFor="name" className="sr-only">Nama Anda</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nama Anda"
                  className="w-full px-5 py-3 border border-border bg-background rounded-xl shadow-sm focus:ring-primary focus:border-primary text-text placeholder-textSecondary"
                  required
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label htmlFor="email" className="sr-only">Email Anda</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Anda"
                  className="w-full px-5 py-3 border border-border bg-background rounded-xl shadow-sm focus:ring-primary focus:border-primary text-text placeholder-textSecondary"
                  required
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label htmlFor="message" className="sr-only">Pesan Anda</label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Pesan Anda"
                  className="w-full px-5 py-3 border border-border bg-background rounded-xl shadow-sm focus:ring-primary focus:border-primary text-text placeholder-textSecondary"
                  required
                ></textarea>
              </motion.div>
              <motion.div variants={itemVariants}>
                <motion.button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary text-white font-semibold rounded-xl shadow-lg hover:bg-secondary transition-colors"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Kirim Pesan
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <h3 className="text-2xl font-bold text-text">Informasi Kontak</h3>
            {[
              { icon: Phone, text: "+62 851-6118-8515" }, // Updated phone
              { icon: Mail, text: "okaokejoss99@gmail.com" }, // Updated email
              { icon: MapPin, text: "Jawa Tengah, Indonesia" } // Simplified address
            ].map((item, index) => (
              <motion.div key={index} className="flex items-center space-x-4" variants={itemVariants}>
                <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white">
                  <item.icon size={20} />
                </div>
                <p className="text-text text-lg">{item.text}</p>
              </motion.div>
            ))}
            
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
