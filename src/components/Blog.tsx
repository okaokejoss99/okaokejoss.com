import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, User } from 'lucide-react';

const Blog = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const blogPosts = [
    {
      image: "https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Web Development",
      title: "Membangun Aplikasi React dengan Vite dan Tailwind CSS",
      excerpt: "Panduan langkah demi langkah untuk memulai proyek React modern dengan alat-alat populer ini.",
      date: "15 Mei 2024",
      author: "Oka Farel Evansyah, A.Md.Kom., CDM., CT",
      link: "#"
    },
    {
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "UI/UX Design",
      title: "Prinsip Desain Responsif untuk Pengalaman Pengguna yang Lebih Baik",
      excerpt: "Pelajari cara membuat situs web Anda terlihat hebat di perangkat apa pun.",
      date: "10 Mei 2024",
      author: "Oka Farel Evansyah, A.Md.Kom., CDM., CT",
      link: "#"
    },
    {
      image: "https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Career",
      title: "Tips untuk Membangun Portofolio Pengembang yang Kuat",
      excerpt: "Saran praktis untuk menampilkan proyek Anda dan menarik calon pemberi kerja.",
      date: "05 Mei 2024",
      author: "Oka Farel Evansyah, A.Md.Kom., CDM., CT",
      link: "#"
    },
    {
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Productivity",
      title: "Mengelola Proyek Pengembangan dengan Metodologi Agile",
      excerpt: "Cara efektif untuk mengorganisir alur kerja Anda dan berkolaborasi dengan tim.",
      date: "01 Mei 2024",
      author: "Oka Farel Evansyah, A.Md.Kom., CDM., CT",
      link: "#"
    },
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
    <section id="blog" className="py-20 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Wawasan</span> & Artikel Saya
          </motion.h2>
          <motion.p
            className="text-textSecondary max-w-2xl mx-auto text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Jelajahi pemikiran saya tentang pengembangan web, desain, dan tren teknologi.
          </motion.p>
        </motion.div>

        <motion.div 
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {blogPosts.map((post, index) => (
            <motion.div 
              key={index} 
              className="bg-surface rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden border border-border"
              variants={cardVariants}
              whileHover={{ y: -10 }}
            >
              <a href={post.link} aria-label={`Read more about ${post.title}`}>
                <motion.img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover rounded-t-2xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
              </a>
              <div className="p-6 relative z-10">
                <motion.span 
                  className="text-primary text-sm font-medium mb-2 block"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {post.category}
                </motion.span>
                <motion.h3 
                  className="text-xl font-semibold text-text mb-3 group-hover:text-primary transition-colors"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.6 }}
                >
                  <a href={post.link} className="hover:underline">{post.title}</a>
                </motion.h3>
                <motion.p 
                  className="text-textSecondary text-sm leading-relaxed mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.7 }}
                >
                  {post.excerpt}
                </motion.p>
                <motion.div 
                  className="flex items-center justify-between text-textSecondary text-xs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 + 0.8 }}
                >
                  <span className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <User size={14} />
                    <span>{post.author}</span>
                  </span>
                </motion.div>
                <motion.a
                  href={post.link}
                  className="mt-4 inline-block text-primary hover:text-secondary transition-colors font-medium text-sm opacity-0 group-hover:opacity-100"
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: index * 0.1 + 0.9 }}
                  whileHover={{ x: 5 }}
                >
                  Baca Selengkapnya &rarr;
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.button
            className="bg-primary text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-secondary transition-colors shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Lihat Semua Artikel
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
