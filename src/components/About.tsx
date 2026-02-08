import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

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
    <section id="home" className="pt-20 pb-2 lg:pt-24 lg:pb-4 bg-surface relative overflow-hidden">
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
          className="flex flex-col lg:flex-row gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Image content - Order 1 on mobile (sm and below), Order 2 on desktop (lg and above) */}
          <motion.div 
            className="relative order-1 lg:order-2 w-full lg:w-1/2" 
            variants={itemVariants}
          >
            <motion.img
              src="/assets/profil.png"
              alt="Oka Farel Evansyah - Digital Marketing & Business Development Consultant"
              className="relative w-full h-36 lg:h-[400px] object-contain rounded-2xl"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
            <motion.h2 
              className="text-base md:text-4xl font-bold text-text mb-0 text-center whitespace-nowrap"
              variants={itemVariants}
            >
              Oka Farel Evansyah, A.Md.Kom., CDM., CT
            </motion.h2>
            <motion.h3 
              className="text-xs md:text-xl font-medium text-textSecondary text-center"
              variants={itemVariants}
            >
              Information Technology - Digital Business & E-Commerce University Of Brawijaya 
            </motion.h3>
            <motion.p 
              className="text-xs md:text-base font-medium text-primary text-center mt-1"
              variants={itemVariants}
            >
              Currently studying Digital Business Management (Corp. Awardee) at Binus Online University (Fully Funded)
            </motion.p>
          </motion.div>

          {/* Description content - Order 2 on mobile (sm and below), Order 1 on desktop (lg and above) */}
          <motion.div className="relative space-y-1 -mt-4 lg:pt-10 order-2 lg:order-1 w-full lg:w-1/2" variants={itemVariants}>
            <motion.div variants={itemVariants}>
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-text mb-2 md:mb-6"
                variants={itemVariants}
              >
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">About</span> Me
              </motion.h2>
              <motion.p 
                className="text-textSecondary leading-relaxed mb-2 md:mb-4 text-lg"
                variants={itemVariants}
              >
                Hello! I am Business Development & Digital Marketing Consultant and Specialist
Helping businesses grow through strategy and digital execution.
              </motion.p>

              {/* Sertifikasi Kompetensi Section */}
              <div className="mb-12 md:mb-12">
                <h3 className="text-lg md:text-xl font-bold text-text mb-2 md:mb-3">
                  Sertifikasi Kompetensi
                </h3>
                
                <motion.div 
                  className="relative rounded-lg border-2 border-primary hover:border-secondary transition-colors"
                  variants={itemVariants}
                  whileHover={{ scale: 1.01 }}
                  style={{ isolation: 'isolate', overflow: 'visible' }}
                >
                  {/* Inner container with overflow hidden for scrolling logos */}
                  <div className="flex items-center p-2 md:p-4 max-h-32 md:max-h-44 overflow-hidden">
                    {/* Scrolling Logo Container - Centered Vertically */}
                    <div className="flex items-center gap-2 md:gap-3 relative flex-1" style={{ zIndex: 1 }}>
                      <motion.div 
                        className="flex items-center gap-2 md:gap-3"
                        animate={{ x: [0, -1000] }}
                        transition={{
                          x: {
                            repeat: Infinity,
                            repeatType: "loop",
                            duration: 20,
                            ease: "linear",
                          },
                        }}
                      >
                      {/* First set of logos */}
                      {/* BNSP */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-40 h-40 md:w-44 md:h-44 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/3.3.webp" 
                          alt="BNSP Badge" 
                          className="w-full h-full object-contain"
                        />
                      </motion.a>

                      {/* MSIB */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-60 h-40 md:w-94 md:h-44 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/MSIB_adalah_6ef096528a.webp" 
                          alt="MSIB Logo" 
                          className="w-full h-full object-contain"
                        />
                      </motion.a>

                      {/* TTP2020 */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-48 h-36 md:w-52 md:h-40 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/TTP2020.png" 
                          alt="TTP 2020 Logo" 
                          className="w-full h-full object-contain"
                        />
                      </motion.a>

                      {/* RevoU */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-36 h-28 md:w-40 md:h-32 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/Logo_revou.png" 
                          alt="RevoU Logo" 
                          className="w-3/4 h-3/4 object-contain"
                        />
                      </motion.a>

                      {/* Second set of logos (duplicate for seamless loop) */}
                      {/* BNSP */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-40 h-40 md:w-44 md:h-44 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/3.3.webp" 
                          alt="BNSP Badge" 
                          className="w-full h-full object-contain"
                        />
                      </motion.a>

                      {/* MSIB */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-60 h-40 md:w-94 md:h-44 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/MSIB_adalah_6ef096528a.webp" 
                          alt="MSIB Logo" 
                          className="w-full h-full object-contain"
                        />
                      </motion.a>

                      {/* TTP2020 */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-48 h-36 md:w-52 md:h-40 flex items-center justify-center flex-shrink-0 mr-4"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/TTP2020.png" 
                          alt="TTP 2020 Logo" 
                          className="w-full h-full object-contain"
                        />
                      </motion.a>

                      {/* RevoU */}
                      <motion.a 
                        href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-36 h-28 md:w-40 md:h-32 flex items-center justify-center flex-shrink-0 mr-8"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        style={{ zIndex: 1 }}
                      >
                        <img 
                          src="/assets/Logo_revou.png" 
                          alt="RevoU Logo" 
                          className="w-3/4 h-3/4 object-contain"
                        />
                      </motion.a>
                    </motion.div>
                  </div>
                  </div>
                  
                  {/* See More Badge - Positioned at bottom left corner, centered on border */}
                  <motion.a
                    href="https://drive.google.com/drive/folders/1qMk3a8ADosxSGt40F89UmvDshLfNaHda?usp=sharing?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute px-3 md:px-4 py-2 bg-primary text-white rounded-lg font-medium text-sm hover:bg-secondary transition-colors whitespace-nowrap left-[40px] md:left-[70px]"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ 
                      zIndex: 50,
                      bottom: '-18px',
                      transform: 'translateX(-50%)' 
                    }}
                  >
                    See More
                  </motion.a>
                </motion.div>
              </div>


             <motion.p 
                className="hidden md:block text-textSecondary leading-relaxed text-lg"
                variants={itemVariants}
              >
A graduate of Brawijaya University with an Associate Degree in Computer Science (AMd.Kom) majoring in Information Technology - Ecommerce, with a GPA of 3.88. Currently pursuing Digital Business Management at Binus Online University (Fully Funded Corporate Awardee). <br/>
                Fresh Graduate dengan pengalaman sekitar 5 tahun di bidang digital marketing dan bisnis development. Saya memiliki passion yang kuat dalam menciptakan strategi digital, termasuk sales, social media marketing, dan manajemen branding. Selain itu, saya juga berpengalaman dalam bisnis development, baik secara konvensional, digital, maupun hybrid, dengan fokus pada transformasi tantangan bisnis menjadi peluang pertumbuhan yang signifikan.
              </motion.p>
            </motion.div>

            {/* <motion.div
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
</motion.div> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
