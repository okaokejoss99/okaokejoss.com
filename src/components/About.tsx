import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
// Removed Megaphone, Target, BarChart2 as they are moved to KeyOfferings

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
    <section id="home" className="pt-20 bg-surface relative overflow-hidden">
      {/* Background glow effect */}
      <motion.div
        className="absolute top-1/4 left-0 w-64 h-64 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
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
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 gap-12 items-center" // Reverted to responsive grid
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Image content - Order 1 on mobile (sm and below), Order 2 on desktop (lg and above) */}
          <motion.div 
            className="relative order-1 lg:order-2" 
            variants={itemVariants}
          >
            <motion.img
              src="https://i.imgur.com/vsnUJ5g.png"
              alt="Professional working on laptop"
              className="relative w-full h-36 lg:h-[400px] object-contain rounded-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <motion.h2 
              className="text-xl md:text-4xl font-bold text-text mb-0 text-center"
              variants={itemVariants}
            >
              Oka Farel Evansyah, A.Md.Kom., CDM., CT
            </motion.h2>
            <motion.h3 
              className="text-sm md:text-xl font-medium text-textSecondary text-center"
              variants={itemVariants}
            >
              Digital Business & E-Commerce University Of Brawijaya 
            </motion.h3>
          </motion.div>

          {/* Description content - Order 2 on mobile (sm and below), Order 1 on desktop (lg and above) */}
          <motion.div className="relative space-y-2 -top-7 lg:pt-10 order-2 lg:order-1" variants={itemVariants}>
            <motion.div variants={itemVariants}>
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-text mb-6"
                variants={itemVariants}
              >
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">About</span> Me
              </motion.h2>
              <motion.p 
                className="text-textSecondary leading-relaxed mb-4 text-lg"
                variants={itemVariants}
              >
                Hello! I am Oka Farel Evansyah, A.Md.Kom., CDM., CT, a consultant and specialist in business development and digital marketing.
              </motion.p>

              {/* Sertifikasi Kompetensi Section */}
              <div className="mb-4">
                <h3 className="text-lg md:text-xl font-bold text-text mb-3">
                  Sertifikasi Kompetensi
                </h3>
                <motion.div 
                  className="flex items-center justify-between border-2 border-primary rounded-lg p-2 md:p-3 hover:border-secondary transition-colors"
                  whileHover={{ scale: 1.01 }}
                  variants={itemVariants}
                >
                  {/* Logo Container - Centered */}
                  <div className="flex items-center justify-center gap-3 md:gap-4 flex-1">
                    {/* BNSP */}
                    <motion.a 
                      href="#"
                      className="w-28 h-28 md:w-36 md:h-36 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <img 
                        src="/assets/3.3.webp" 
                        alt="BNSP Badge" 
                        className="w-full h-full object-contain"
                      />
                    </motion.a>

                    {/* MSIB - Sebesar BNSP */}
                    <motion.a 
                      href="#"
                      className="w-28 h-28 md:w-64 md:h-64 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <img 
                        src="/assets/MSIB_adalah_6ef096528a.webp" 
                        alt="MSIB Logo" 
                        className="w-full h-full object-contain"
                      />
                    </motion.a>

                    {/* TTP2020 (Trust) - Sebesar BNSP */}
                    <motion.a 
                      href="#"
                      className="w-28 h-28 md:w-48 md:h-48 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <img 
                        src="/assets/TTP2020.png" 
                        alt="TTP 2020 Logo" 
                        className="w-full h-full object-contain"
                      />
                    </motion.a>

                    {/* RevoU - Sama tinggi dengan logo lainnya */}
                    <motion.a 
                      href="#"
                      className="w-28 h-28 md:w-24 md:h-24 flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <img 
                        src="/assets/Logo_revou.png" 
                        alt="RevoU Logo" 
                        className="w-auto h-full object-contain"
                        style={{ maxWidth: '60%' }}
                      />
                    </motion.a>
                  </div>
                  
                  {/* See More Badge */}
                  <motion.a
                    href="#"
                    className="ml-3 md:ml-4 px-3 md:px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:bg-secondary transition-colors whitespace-nowrap"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    See More
                  </motion.a>
                </motion.div>
              </div>


             <motion.p 
                className="hidden md:block text-textSecondary leading-relaxed text-lg"
                variants={itemVariants}
              >
A graduate of Brawijaya University with an Associate Degree in Computer Science (AMd.Kom) majoring in Information Technology, with a GPA of 3.88. <br/>
                Fresh Graduate dengan pengalaman sekitar 5 tahun di bidang digital marketing dan bisnis development. Saya memiliki passion yang kuat dalam menciptakan strategi digital, termasuk sales, social media marketing, dan manajemen branding. Selain itu, saya juga berpengalaman dalam bisnis development, baik secara konvensional, digital, maupun hybrid, dengan fokus pada transformasi tantangan bisnis menjadi peluang pertumbuhan yang signifikan.
              </motion.p>
            </motion.div>

            {/* The 'space-y-4' div has been moved to KeyOfferings.tsx */}

            <motion.div
  className="hidden md:grid grid-cols-3 gap-6 pt-8"
  variants={itemVariants}
>
  {[
    { number: "50+", label: "Kampanye Sukses" },
    { number: "5+", label: "Tahun Pengalaman" },
    { number: "150%", label: "ROI Rata-rata Klien" }
  ].map((stat, index) => (
    <motion.div
      key={index}
      className="text-center"
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        className="text-3xl font-bold text-primary mb-2"
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 1, scale: 1 } : {}}
        transition={{ delay: 1 + index * 0.2, duration: 0.5 }}
      >
        {stat.number}
      </motion.div>
      <div className="text-textSecondary text-sm font-medium">{stat.label}</div>
    </motion.div>
  ))}
</motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
