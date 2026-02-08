import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, GraduationCap, Lightbulb } from 'lucide-react'; // Icons for achievements
import Lightbox from './Lightbox'; // Import the new Lightbox component
import { isVideoUrl } from '../utils/media'; // Import isVideoUrl

const achievementsData = [
  // {
  //   id: 1,
  //   title: "Juara 1 Lomba Desain Grafis Nasional",
  //   description: "Meraih juara pertama dalam kompetisi desain grafis tingkat nasional yang diselenggarakan oleh Asosiasi Desainer Grafis Indonesia pada tahun 2022, mengalahkan 500+ peserta.",
  //   icon: Award,
  //   images: ["https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"] // Changed to images array
  // },
  // {
  //   id: 2,
  //   title: "Sertifikasi Google Ads Specialist",
  //   description: "Berhasil mendapatkan sertifikasi resmi sebagai Google Ads Specialist dari Google pada tahun 2023, menunjukkan keahlian dalam strategi periklanan digital dan optimasi kampanye.",
  //   icon: GraduationCap,
  //   images: ["https://images.pexels.com/photos/5926390/pexels-photo-5926390.jpeg?auto=compress&cs=tinysrgb&w=800"] // Changed to images array
  // },
  // {
  //   id: 3,
  //   title: "Pembicara Seminar Digital Marketing",
  //   description: "Diundang sebagai pembicara utama dalam seminar digital marketing di Universitas Brawijaya pada tahun 2023, berbagi wawasan tentang tren terbaru dan strategi efektif.",
  //   icon: Lightbulb,
  //   images: ["https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800"] // Changed to images array
  // },
  // {
  //   id: 4,
  //   title: "Pengembangan Strategi Bisnis Startup",
  //   description: "Memimpin tim dalam mengembangkan dan meluncurkan strategi bisnis yang sukses untuk startup teknologi, menghasilkan pertumbuhan pengguna sebesar 200% dalam 6 bulan.",
  //   icon: Lightbulb,
  //   images: ["https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800"] // Changed to images array
  // },
  // {
  //   id: 5,
  //   title: "Kontributor Artikel Pemasaran Digital",
  //   description: "Menjadi kontributor tetap untuk majalah industri terkemuka, menulis artikel mendalam tentang SEO, SEM, dan tren media sosial, menjangkau ribuan pembaca.",
  //   icon: Lightbulb,
  //   images: ["https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800"] // Changed to images array
  // },
  {
    id: 6,
    title: "MSIB Kampus Merdeka Batch 6 - Digital Marketing Masters (CIAS)",
    description: "Lolos seleksi ketat MSIB Batch 6 dengan tingkat kompetisi tinggi - dari 300.000+ pendaftar nasional, hanya sekitar 50.000 mahasiswa yang diterima (acceptance rate ~16%). Bergabung dengan tim digital marketing agency 'SOOKA' dalam Program MSIB Kampus Merdeka bersama mitra PT Corporate Innovation Asia (CIAS) Batch 6, menjelajahi peluang dan mendorong batas-batas kemajuan digital. Menerima Award Mahasiswa Teraktif dari Perusahaan CIAS, terpilih di antara 199 mahasiswa S1/D4 semester 6, sebagai satu-satunya mahasiswa D3 semester 4.",
    icon: GraduationCap,
    type: "achievement",
    images: [ // Changed to images array with multiple images
      "https://i.imgur.com/v96X1Rc.jpeg",
      "https://i.imgur.com/YOq91DV.png",
    ]
  },
  {
    id: 8,
    title: "Award Mahasiswa Teraktif - CIAS",
    description: "Menerima Award Mahasiswa Teraktif dari Perusahaan CIAS, terpilih di antara 199 mahasiswa S1/D4 semester 6, sebagai satu-satunya mahasiswa D3 semester 4.",
    icon: Award,
    type: "award",
    link: "https://www.instagram.com/p/C6_MHgIy0D3/?img_index=3&igsh=MTZzNTF2ajV6MWVqNg==",
    images: [
      "/assets/aktif.png"
    ]
  },
  {
    id: 7,
    title: "MSIB Kampus Merdeka Batch 7 - Digital Marketing Specialist (PT Otak Kanan)",
    description: "Pengalaman berharga mengikuti Magang Bersertifikat Kampus Merdeka (MSIB) periode September–Desember 2024 bersama PT Otak Kanan, sebagai lanjutan dari Studi Independen Bersertifikat Batch 6. Dua kali terlibat di bidang Digital Marketing yang selaras dengan studi Bisnis Digital & E-Commerce, menjadi proses pembelajaran yang bermakna. Semoga program MSIB dapat terus berlanjut sebagai wadah pengembangan talenta profesional.",
    icon: GraduationCap,
    type: "achievement",
    images: [
      "https://i.imgur.com/VnQcJmJ.png",
			"https://i.imgur.com/VEGQzA8.jpeg",
			"https://i.imgur.com/QWiVOWO.png",
      "https://pouch.jumpshare.com/preview/9M6bEbBMixNt4PlMwLSfQHb0Kor-uoi-0LsM3b14WvbH-jQSmdcqrYZ-arJttwYLLB5NZ0AxpS31e5Ui6YfzZzDTP9Gtzg2QfR74uM8yKIkidh_rLSMkzuGpfjg7J9rkkSI5OqFkjmME4L8gs449nm6yjbN-I2pg_cnoHs_AmgI.mp4"
    ]
  },
  {
    id: 9,
    title: "Cumlaude Graduate - Brawijaya University",
    description: "Lulus dengan predikat Cumlaude dari Universitas Brawijaya dengan IPK 3.88 pada program studi Bisnis Digital & E-Commerce. Pencapaian akademik ini mencerminkan dedikasi dan konsistensi dalam menguasai bidang teknologi informasi dan bisnis digital.",
    icon: GraduationCap,
    type: "award",
    images: [
      "/assets/cumlaude.jpeg"
    ]
  },
];

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // State for Lightbox
  const [isLightboxOpen, setIsLightboxOpen] = React.useState(false);
  const [selectedMedia, setSelectedMedia] = React.useState<string[]>([]);
  const [currentMediaIndex, setCurrentMediaIndex] = React.useState(0);

  // State for Detail Modal
  const [isDetailModalOpen, setIsDetailModalOpen] = React.useState(false);
  const [selectedAchievement, setSelectedAchievement] = React.useState<any>(null);

  const openLightbox = (media: string[], index: number) => {
    setSelectedMedia(media);
    setCurrentMediaIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setSelectedMedia([]);
    setCurrentMediaIndex(0);
  };

  const openDetailModal = (achievement: any) => {
    setSelectedAchievement(achievement);
    setIsDetailModalOpen(true);
  };

  const closeDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedAchievement(null);
  };

  const goToNextMedia = () => {
    setCurrentMediaIndex((prevIndex) => (prevIndex + 1) % selectedMedia.length);
  };

  const goToPrevMedia = () => {
    setCurrentMediaIndex((prevIndex) => (prevIndex - 1 + selectedMedia.length) % selectedMedia.length);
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
    <section id="achievements" className="py-20 bg-background relative overflow-hidden">
      {/* Background glow effects */}
      <motion.div
        className="absolute top-1/4 right-0 w-64 h-64 bg-secondary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 left-0 w-72 h-72 bg-accent/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-12"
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
  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Achievements</span> & Awards
</motion.h2>

          <motion.p
            className="text-textSecondary text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Jejak perjalanan dan pengakuan atas dedikasi serta keahlian saya di berbagai bidang.
          </motion.p>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {achievementsData.map((achievement) => (
            <motion.div
              key={achievement.id}
              className="group relative bg-gradient-to-br from-surface to-surface/50 rounded-2xl overflow-hidden shadow-xl border border-border/50 backdrop-blur-sm"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {/* Type Badge - Award or Achievement */}
              <div className="absolute top-4 right-4 z-30">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg ${
                  achievement.type === 'award' 
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                    : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                }`}>
                  {achievement.type === 'award' ? 'Award' : 'Achievement'}
                </span>
              </div>
              
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              {/* Image container with enhanced styling */}
              {achievement.images && achievement.images.length > 0 && (
                <div
                  className="relative w-full h-56 overflow-hidden cursor-pointer bg-gradient-to-br from-primary/10 to-secondary/10"
                  onClick={() => openLightbox(achievement.images, 0)}
                >
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Image/Video */}
                  {achievement.images[0] && (
                    isVideoUrl(achievement.images[0]) ? (
                      <video
                        src={achievement.images[0]}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        muted
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={achievement.images[0]}
                        alt={achievement.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                    )
                  )}
                  
                  {/* View indicator */}
                  <div className="absolute bottom-3 right-3 z-20 bg-primary/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Click to view
                  </div>
                </div>
              )}
              
              {/* Content container */}
              <div className="p-6 relative z-10">
                {/* Icon badge */}
                <div className="absolute -top-8 left-6 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="mt-6">
                  <h3 className="text-xl font-bold text-text mb-3 group-hover:text-primary transition-colors duration-300">
                    {achievement.title}
                  </h3>
                  <p className="text-textSecondary text-sm leading-relaxed line-clamp-4 mb-4">
                    {achievement.description}
                  </p>
                  
                  {/* View Details Button */}
                  <motion.button
                    onClick={() => openDetailModal(achievement)}
                    className="mt-2 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium rounded-lg hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
              
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Detail Modal */}
      {isDetailModalOpen && selectedAchievement && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDetailModal}
        >
          <motion.div
            className="bg-surface rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-border relative"
            initial={{ scale: 0.9, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 50 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={closeDetailModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-300 shadow-lg"
            >
              <svg className="w-6 h-6 text-text hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Type Badge */}
            <div className="absolute top-4 left-4 z-10">
              <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg ${
                selectedAchievement.type === 'award' 
                  ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white' 
                  : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
              }`}>
                {selectedAchievement.type === 'award' ? 'Award' : 'Achievement'}
              </span>
            </div>

            {/* Image Gallery */}
            {selectedAchievement.images && selectedAchievement.images.length > 0 && (
              <div className="relative w-full h-80 bg-gradient-to-br from-primary/10 to-secondary/10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                {isVideoUrl(selectedAchievement.images[0]) ? (
                  <video
                    src={selectedAchievement.images[0]}
                    className="w-full h-full object-cover"
                    controls
                    preload="metadata"
                  />
                ) : (
                  <img
                    src={selectedAchievement.images[0]}
                    alt={selectedAchievement.title}
                    className="w-full h-full object-cover"
                  />
                )}
                
                {/* View All Images Button */}
                {selectedAchievement.images.length > 1 && (
                  <button
                    onClick={() => openLightbox(selectedAchievement.images, 0)}
                    className="absolute bottom-4 right-4 px-4 py-2 bg-primary/90 backdrop-blur-sm text-white rounded-lg text-sm font-medium hover:bg-primary transition-colors duration-300 shadow-lg"
                  >
                    View All ({selectedAchievement.images.length})
                  </button>
                )}
              </div>
            )}

            {/* Content */}
            <div className="p-8">
              {/* Icon and Title */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <selectedAchievement.icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-text mb-2">
                    {selectedAchievement.title}
                  </h2>
                  <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full" />
                </div>
              </div>

              {/* Description */}
              <div className="prose prose-invert max-w-none">
                <p className="text-textSecondary text-base leading-relaxed whitespace-pre-line">
                  {selectedAchievement.description}
                </p>
              </div>

              {/* Instagram Link Button */}
              {selectedAchievement.link && (
                <div className="mt-6">
                  <a
                    href={selectedAchievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    View on Instagram
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Lightbox Component */}
      <Lightbox
        images={selectedMedia}
        currentIndex={currentMediaIndex}
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
        onNext={goToNextMedia}
        onPrev={goToPrevMedia}
      />
    </section>
  );
};

export default Achievements;
