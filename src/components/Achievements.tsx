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
    title: "MSIB Kampus Merdeka Batch 6 - Digital Marketing Masters",
    description: "Bergabung dengan tim digital marketing agency “SOOKA” dalam Program MSIB Kampus Merdeka bersama mitra PT Corporate Innovation Asia (CIAS) Batch 6, menjelajahi peluang dan mendorong batas-batas kemajuan digital.",
    icon: GraduationCap,
    images: [ // Changed to images array with multiple images
      "https://i.imgur.com/v96X1Rc.jpeg",
      "https://i.imgur.com/YOq91DV.png",
    ]
  },
  {
    id: 7,
    title: "MSIB 7 RECAP",
    description: "Pengalaman yang seru dan sangat berharga mengikuti Magang Bersetifikat Kampus Merdeka. Dimulai pada bulan September hingga akhir bulan Desember 2024. Ini merupakan pengalaman kedua mengikuti Program Magang Bersetifikat Kampus Merdeka Batch 7, setelah sebelumnya mengikuti Studi Independen Bersertifikat Batch 6 pada Februari 2024. Program Magang Kampus Merdeka sangat baik dalam pembentukan Tenaga Ahli dibidangnya masing-masing. Dua kali mengikuti Program ini dengan bidang Digital Marketing sesuai dengan study saya di kampus yaitu Bisnis Digital & E-Commerce. Semoga Magang MSIB ini dapat terlaksana kembali setelah isu pembatalan akibat perubahan aturan Kemendikbud tahun 2025. #msib #kampusmerdeka",
    icon: GraduationCap,
    images: [
      "https://i.imgur.com/VnQcJmJ.png",
			"https://i.imgur.com/VEGQzA8.jpeg",
			"https://i.imgur.com/QWiVOWO.png",
      "https://pouch.jumpshare.com/preview/9M6bEbBMixNt4PlMwLSfQHb0Kor-uoi-0LsM3b14WvbH-jQSmdcqrYZ-arJttwYLLB5NZ0AxpS31e5Ui6YfzZzDTP9Gtzg2QfR74uM8yKIkidh_rLSMkzuGpfjg7J9rkkSI5OqFkjmME4L8gs449nm6yjbN-I2pg_cnoHs_AmgI.mp4"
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
              className="bg-surface rounded-xl p-6 shadow-lg border border-border flex flex-col items-center text-center"
              variants={itemVariants}
              whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0,0,0,0.3)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {achievement.images && achievement.images.length > 0 && (
                <div
                  className="mb-4 w-full h-48 overflow-hidden rounded-lg cursor-pointer"
                  onClick={() => openLightbox(achievement.images, 0)} // Open lightbox on media click
                >
                  {/* Display the first media item as thumbnail */}
                  {achievement.images[0] && (
                    isVideoUrl(achievement.images[0]) ? (
                      <video
                        src={achievement.images[0]}
                        className="w-full h-full object-contain object-center"
                        muted // Muted for thumbnail preview
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={achievement.images[0]}
                        alt={achievement.title}
                        className="w-full h-full object-contain object-center"
                      />
                    )
                  )}
                </div>
              )}
              <h3 className="text-xl font-bold text-text mb-2">{achievement.title}</h3>
              <p className="text-textSecondary text-sm leading-relaxed">{achievement.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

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
