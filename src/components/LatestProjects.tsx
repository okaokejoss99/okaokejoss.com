import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import toast from 'react-hot-toast'; // Import toast

const UNDER_CONSTRUCTION_IMAGE = "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800";
const UNDER_CONSTRUCTION_DESCRIPTION = `
    <p class="text-textSecondary text-sm italic">Proyek ini sedang dalam pengembangan. Nantikan pembaruan menarik segera!</p>
`;

const projects = [
    {
        name: "Artica Hotel Tawangmangu",
        logo: "https://i.imgur.com/xBoShaa.jpeg",
        link: "https://articahotel.com",
        description: `
            <h4 class="font-bold mb-2 text-text">Project Awal (Selesai)</h4>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Menjadi konsultan dan analis sistem web developer dan bisnis developer.</li>
                <li>Pengamanan security sistem backend dan kerangka stakeholder yang memiliki fitur-fitur beragam (admin resepsionis, admin sales, admin manager, dan admin owner).</li>
            </ul>
            <p class="mb-4 text-textSecondary text-sm italic">Berhasil menyelesaikan proyek Sistem Website dan Website pemesanan hotel, berikut dengan pengamanan database dan backend dalam waktu singkat (proyek mangkrak 12 bulan dapat diselesaikan dalam 7 hari).</p>

            <h4 class="font-bold mb-2 text-text">Project Selanjutnya</h4>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Mengoptimalkan SEO dan SEM (Google Ads) secara website, serta mengoptimalkan SEO Google Maps.</li>
                <li>Membangun BMC Artica Hotel untuk mencari VPC (Value Proposition Canvas) demi menemukan USP dan nilai utama untuk dijadikan konten artikel dan konten media sosial (OTE).</li>
                <li>Menjadi Trainer sekaligus membuatkan Strategi SMM (Social Media Marketing) dengan menggunakan Content Creator internal Artica Hotel, baik konten organik maupun anorganik (Advertising Sosial Media).</li>
                <li>Menjalankan Advertising dari Google Ads dan mengoptimalkan riset SEO Google Maps Rating, sekaligus OTE (Traveloka, Tiket.com, dll).</li>
                <li>Mengintegrasikan pelayanan hospitality serta USP dari Hotel Artica (baik kamar dan SDM) dengan penetapan target pengembangan bisnis (Bisdev) serta optimasi Digital Marketing.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Raisu Haircare",
        logo: "https://i.imgur.com/DZMkX51.jpeg",
        link: "https://msha.ke/raisu.official",
        description: "Digital markering spesialist. Sebagi ledaer of team brand raisu hair care",
        isUnderConstruction: false
    },
	{
        name: "CIAS",
        logo: "https://media.licdn.com/dms/image/v2/C560BAQElGBRc1K55DA/company-logo_200_200/company-logo_200_200/0/1674208494755/corporate_innovation_asia_logo?e=2147483647&v=beta&t=8sMZsODuml9Dksx-FDaSJJQAmdQMbu1TGG7kkVIlI-Y",
        link: "https://www.cias.co/",
        description: "Konsultan Digital Marketing",
        isUnderConstruction: false
    },
    {
        name: "PT. Otak Kanan",
        logo: "https://i.imgur.com/B5m1bTZ.png",
        link: "https://otakkanan.co.id/",
        description: `
    <h4 class="font-bold mb-2 text-text">MSIB Batch 7 Internship</h4>
    <p class="mb-4 text-textSecondary text-sm">
        Peserta magang sebagai **Digital Marketing Specialist** dalam program MSIB (Magang dan Studi Independen Bersertifikat) Batch 7 di PT. Otak Kanan.
    </p>

    <h4 class="font-bold mb-2 text-text">Tanggung Jawab Utama</h4>
    <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
        <li>Bertindak sebagai **Leader of Team** untuk brand **Raisu Haircare**.</li>
        <li>Mengembangkan dan mengimplementasikan strategi pemasaran digital untuk meningkatkan visibilitas dan penjualan produk.</li>
        <li>Melakukan analisis pasar dan kompetitor untuk mengidentifikasi peluang baru.</li>
        <li>Mengelola kampanye iklan online dan media sosial.</li>
        <li>Memimpin tim dalam menciptakan konten yang menarik dan relevan untuk target audiens.</li>
    </ul>
`,
        isUnderConstruction: false
    },
    
    {
        name: "Kamiz Choc's",
        logo: "https://i.imgur.com/ilEvGqD.jpeg",
        link: "https://www.instagram.com/kamizchocs/?hl=id",
        description: "Konsultan Digital Marketing & Digital Marketer (Implementator Sekalikus Konsultan)",
        isUnderConstruction: false
    },
    {
        name: "Okaoke",
        logo: "https://i.imgur.com/YtquEec.jpeg",
        link: "https://www.instagram.com/okaoke_official/",
        description: UNDER_CONSTRUCTION_DESCRIPTION,
        isUnderConstruction: false
    },
    {
        name: "Bothie Boba",
        logo: "https://i.imgur.com/fNbkUKA.jpeg",
        link: "https://www.instagram.com/bothieboba.id/",
        description: "Branch Owner",
        isUnderConstruction: false
    },
    {
        name: "Mangkok Londo",
        logo: "https://i.imgur.com/aOvMxMa.png",
        link: "https://www.instagram.com/mangkoklondo.id/",
        description: "Business Owner",
        isUnderConstruction: false
    },
    {
        name: "Yourbae Crafted",
        logo: "https://i.imgur.com/sHyI7fK.jpeg",
        link: "https://www.instagram.com/yourbae.crafted",
        description: "Business Owner",
        isUnderConstruction: false
    },
    {
        name: "Om Vape",
        logo: "https://i.imgur.com/G9ppwNX.jpeg",
        link: "https://www.instagram.com/omvape_kra?igsh=MzJ0aGpydnR2c2Zr",
        description: "Business Owner",
        isUnderConstruction: false
    },
];

const LatestProjects = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const [openProjectIndex, setOpenProjectIndex] = useState(null);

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

    const handleOpenModal = (index) => {
        setOpenProjectIndex(index);
    };

    const handleCloseModal = () => {
        setOpenProjectIndex(null);
    };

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

    const project = openProjectIndex !== null ? projects[openProjectIndex] : null;

    return (
        <section id="latest-projects" className="lg:pt-10 sm:pt-0 -top-6 bg-background relative overflow-hidden">
            {/* Background glow effects */}
            <motion.div
                className="absolute top-1/4 left-0 w-72 h-72 bg-accent/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-1/4 right-0 w-72 h-72 bg-primary/10 rounded-full mix-blend-screen filter blur-3xl opacity-50"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    className="text-center mb-2"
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
                        <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Latest</span> Project
                    </motion.h2>
                </motion.div>

                <motion.div
                    ref={ref}
                    className="flex overflow-x-auto space-x-4 md:space-x-6 pb-4 scrollbar-hide"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    {projects.map((project, index) => (
                        <motion.button
                            key={index}
                            onClick={() => handleOpenModal(index)}
                            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-64 md:h-64 rounded-full overflow-hidden flex items-center justify-center text-center group transition-all duration-300 shadow-xl hover:shadow-2xl flex-none cursor-pointer z-10 hover:z-20 p-0"
                            variants={itemVariants}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Image */}
                            <motion.img
                                src={project.logo}
                                alt={project.name}
                                className="absolute inset-0 w-full h-full object-cover rounded-full border-4 border-primary transition-colors duration-300"
                                transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                            {/* Overlay for text readability and hover effect */}
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity duration-300 flex items-center justify-center">
                                <h3 className="text-sm md:text-xl font-bold text-white p-2 md:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {project.name}
                                </h3>
                            </div>
                            {project.isUnderConstruction && (
                                <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center rounded-full">
                                    <span className="text-white text-center font-bold text-sm md:text-lg p-2">Under Construction</span>
                                </div>
                            )}
                        </motion.button>
                    ))}
                </motion.div>
            </div>

            {/* Modal Pop-up */}
            <AnimatePresence>
                {project && (
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleCloseModal}
                    >
                        {/* Backdrop */}
                        <motion.div
                            className="absolute inset-0 bg-black/80"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        />

                        {/* Modal Dialog */}
                        <motion.div
                            className="bg-surface rounded-xl p-6 md:p-8 w-full max-w-lg mx-auto relative z-10 shadow-2xl border border-border overflow-y-auto max-h-[90vh]"
                            initial={{ scale: 0.8, y: 50, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, y: 50, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
                        >
                            <button
                                onClick={handleCloseModal}
                                className="absolute top-4 right-4 text-textSecondary hover:text-text transition-colors duration-200"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                                </svg>
                            </button>

                            <div className="flex flex-col items-center text-center">
                                <img
                                    src={project.logo}
                                    alt={project.name}
                                    className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-primary"
                                />
                                <h4 className="font-bold text-lg md:text-xl text-primary mb-2">{project.name}</h4>
                                <div className="text-left" dangerouslySetInnerHTML={{ __html: project.description }} />
                                {!project.isUnderConstruction && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-6 inline-flex items-center px-4 py-2 bg-primary text-white text-sm md:text-base font-medium rounded-lg hover:bg-accent transition-colors duration-300"
                                    >
                                        Lihat
                                        <svg className="ml-1 w-4 h-4 md:ml-2 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                        </svg>
                                    </a>
                                )}
                                {project.isUnderConstruction && (
                                    <button
                                        onClick={showUnderConstructionToast} // Add onClick handler
                                        className="mt-6 inline-flex items-center px-4 py-2 bg-gray-600 text-white text-sm md:text-base font-medium rounded-lg cursor-not-allowed"
                                        title="Under Construction"
                                    >
                                        Under Construction
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default LatestProjects;
