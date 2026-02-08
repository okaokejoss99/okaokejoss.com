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
        logo: "/assets/artica.png",
        link: "https://articahotel.com",
        description: `
            <h4 class="font-bold mb-2 text-text">Project Awal (Selesai)</h4>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Menjadi konsultan dan analis sistem web developer dan bisnis developer.</li>
                <li>Pengamanan security sistem backend dan kerangka stakeholder yang memiliki fitur-fitur beragam (admin resepsionis, admin sales, admin manager, dan admin owner).</li>
            </ul>
            <p class="mb-4 text-textSecondary text-sm italic">Berhasil menyelesaikan proyek Sistem Website dan Website pemesanan hotel, berikut dengan pengamanan database dan backend dalam waktu singkat (proyek mangkrak 12 bulan dapat diselesaikan dalam 7 hari).</p>

            <h4 class="font-bold mb-2 text-text">Project approved and awaiting implementation phase</h4>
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
        logo: "/assets/raisu.png",
        link: "https://msha.ke/raisu.official",
        description: `
            <h4 class="font-bold mb-2 text-text">Leader of Staff Digital Marketer and TikTok Trainer for Internship Staff - for Brand @Raisu.official at MSIB Batch 7 PT. Otak Kanan</h4>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Lead and supervised an internship digital marketing team in designing and implementing an integrated digital marketing strategy, focusing on social media optimization, live streaming performance, KOL and endorsement activation, CPAS advertising, and e-commerce platform optimization.</li>
                <li>Managed and evaluated Instagram social media performance, achieving the highest follower growth of 39.13% (45 followers) in December 2024 and the highest account reach of 50.33% (45,887) in November 2024 through structured content execution.</li>
                <li>Optimized the integration between social media management and e-commerce platforms by utilizing campaign planning tools, resulting in the highest Shopee conversion rate of 8.67% in November 2024.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
	{
        name: "CIAS",
        logo: "https://media.licdn.com/dms/image/v2/C560BAQElGBRc1K55DA/company-logo_200_200/company-logo_200_200/0/1674208494755/corporate_innovation_asia_logo?e=2147483647&v=beta&t=8sMZsODuml9Dksx-FDaSJJQAmdQMbu1TGG7kkVIlI-Y",
        link: "https://www.cias.co/",
        description: `
            <h4 class="font-bold mb-2 text-text">Digital Marketing Consultant - MSIB Batch 6</h4>
            <p class="mb-4 text-textSecondary text-sm">
                PT Corporate Innovation Asia (CIAS) - Mitra resmi program MSIB Kampus Merdeka Batch 6, perusahaan konsultan inovasi korporat yang berfokus pada transformasi digital dan pengembangan bisnis.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Bergabung dengan tim digital marketing agency 'SOOKA' dalam mengembangkan strategi pemasaran digital untuk berbagai klien korporat.</li>
                <li>Melakukan riset pasar, analisis kompetitor, dan pengembangan strategi konten untuk meningkatkan brand awareness klien.</li>
                <li>Mengimplementasikan kampanye digital marketing terintegrasi meliputi SEO, SEM, social media marketing, dan content marketing.</li>
                <li>Berkolaborasi dengan tim untuk mengoptimalkan performa kampanye digital dan mencapai KPI yang telah ditetapkan.</li>
                <li>Meraih penghargaan sebagai Mahasiswa Teraktif dari 199 peserta MSIB, sebagai satu-satunya mahasiswa D3 semester 4 di antara mahasiswa S1/D4 semester 6.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Cellular X",
        logo: "/assets/cellular.png",
        link: "https://cellularxca.com/",
        gmapsLink: "https://www.google.com/maps/place/Cellular+X/@43.9451623,-68.0240307,3.72z/data=!4m6!3m5!1s0x4cce0f86ce70778d:0x892cd9c98dda4e03!8m2!3d45.4216792!4d-75.6384303!16s%2Fg%2F1thd697_?entry=ttu&g_ep=EgoyMDI2MDIwNC4wIKXMDSoKLDEwMDc5MjA2OUgBUAM%3D",
        description: `
            <h4 class="font-bold mb-2 text-text">E-Commerce Web Development</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Client from Canada - Pembuatan e-commerce website menggunakan CMS WordPress untuk Cellular X, retailer perangkat seluler dan aksesori di Kanada.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Pengembangan website e-commerce dengan WordPress & WooCommerce</li>
                <li>Kustomisasi tema dan plugin sesuai kebutuhan bisnis</li>
                <li>Implementasi fitur pencarian dan filter produk</li>
                <li>Optimasi SEO dan kecepatan loading</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "PT. Otak Kanan",
        logo: "/assets/otak_kanan.png",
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
        name: "Mobile Klinik",
        logo: "",
        link: "https://shop.mobileklinik.ca/collections/all",
        description: `
            <h4 class="font-bold mb-2 text-text">E-Commerce Web Development</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Client from Canada - Pembuatan e-commerce website menggunakan CMS WordPress untuk Mobile Klinik, toko perbaikan dan penjualan perangkat mobile terkemuka di Kanada.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Pengembangan website e-commerce dengan WordPress & WooCommerce</li>
                <li>Integrasi sistem pembayaran dan manajemen inventori</li>
                <li>Optimasi performa dan keamanan website</li>
                <li>Desain responsif untuk berbagai perangkat</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Garasi JF",
        logo: "/assets/jf.png",
        link: "https://www.instagram.com/garasijf/",
        description: `
            <h4 class="font-bold mb-2 text-text">Marketing – Garasi JF</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Berperan dalam perintisan branding dan pemasaran Garasi JF sejak awal berdiri pada Juli 2020 hingga berkembang dan dikenal luas di komunitas motor serta dunia balap motor nasional hingga internasional.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Bertanggung jawab dalam pelaksanaan strategi multi-channel marketing, meliputi pembuatan materi promosi digital berupa desain grafis dan konten videografi untuk media sosial.</li>
                <li>Strategi pemasaran konvensional melalui pendekatan word of mouth dengan membangun relasi langsung ke komunitas-komunitas motor di wilayah Solo Raya.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Lembu Seto Farm",
        logo: "/assets/lembu.png",
        link: "https://www.instagram.com/lembuseto.farm?igsh=MWRlbXlhdXZoczI2MA==",
        description: `
            <h4 class="font-bold mb-2 text-text">Digital Marketing Consultant</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Menyediakan konsultasi dan implementasi strategi digital marketing untuk Lembu Seto Farm, sebuah peternakan modern yang fokus pada produk peternakan berkualitas tinggi.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Membangun brand awareness melalui strategi konten media sosial yang menarik dan edukatif tentang produk peternakan.</li>
                <li>Mengembangkan strategi pemasaran digital untuk meningkatkan engagement dengan target market dan memperluas jangkauan pasar.</li>
                <li>Merancang kampanye promosi yang efektif untuk meningkatkan penjualan produk peternakan secara online dan offline.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "CV. Bejo Rahayu",
        logo: "/assets/bejo.png",
        link: "https://www.instagram.com/cv.bejorahayu?igsh=eTdqMjUyOXo0eHF6",
        description: `
            <h4 class="font-bold mb-2 text-text">Business Development & Digital Marketing Consultant</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Memberikan konsultasi strategis untuk pengembangan bisnis dan pemasaran digital CV. Bejo Rahayu, perusahaan yang bergerak di bidang perdagangan dan distribusi.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Merancang strategi pengembangan bisnis untuk ekspansi pasar dan peningkatan volume penjualan.</li>
                <li>Mengimplementasikan sistem digital marketing untuk meningkatkan visibilitas brand dan menjangkau target market yang lebih luas.</li>
                <li>Mengoptimalkan proses bisnis dan strategi pemasaran untuk meningkatkan efisiensi operasional dan profitabilitas.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Woodroots",
        logo: "/assets/woodroots.png",
        link: "https://www.instagram.com/woodroots.co?igsh=MTJ3bm1ud3QweWo3aw==",
        description: `
            <h4 class="font-bold mb-2 text-text">Brand Development & Digital Marketing</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Clothing Brand - Membangun identitas brand dan strategi pemasaran digital untuk Woodroots, brand fashion lokal yang mengusung konsep sustainable dan natural.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Mengembangkan brand identity dan positioning untuk menciptakan diferensiasi di pasar fashion lokal.</li>
                <li>Merancang dan mengeksekusi strategi social media marketing untuk meningkatkan brand awareness dan engagement dengan target audience.</li>
                <li>Mengelola kampanye digital dan kolaborasi dengan influencer untuk memperluas jangkauan pasar dan meningkatkan penjualan produk.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    
    {
        name: "Kamiz Choc's",
        logo: "/assets/kamiz_chocs.png",
        link: "https://www.instagram.com/kamizchocs/?hl=id",
        description: `
            <h4 class="font-bold mb-2 text-text">Digital Marketer & Content Strategy Trainer - for Brand @kamizchocs at MSIB Batch 6 Corporate Innovation Asia (CIAS)</h4>
            <p class="mb-4 text-textSecondary text-sm">
                Konsultan Digital Marketing & Digital Marketer (Implementator sekaligus Konsultan) untuk brand Kamiz Choc's, brand cokelat lokal yang fokus pada produk berkualitas tinggi.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Merancang dan mengimplementasikan strategi konten digital untuk meningkatkan brand awareness dan engagement di media sosial.</li>
                <li>Memberikan training kepada tim internal tentang content strategy, social media management, dan digital marketing best practices.</li>
                <li>Mengoptimalkan performa kampanye digital marketing untuk meningkatkan conversion rate dan penjualan produk.</li>
                <li>Melakukan analisis performa konten dan memberikan rekomendasi strategis untuk pengembangan brand di platform digital.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Okaoke",
        logo: "/assets/okaoke.png",
        link: "https://www.instagram.com/okaoke_official/",
        description: UNDER_CONSTRUCTION_DESCRIPTION,
        isUnderConstruction: false
    },
    {
        name: "Mangkok Londo",
        logo: "/assets/mangkok_londo.png",
        link: "https://www.instagram.com/mangkoklondo.id/",
        description: `
            <h4 class="font-bold mb-2 text-text">Business Owner & Head Chef | Aug 2020 - Feb 2021</h4>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Developed and implemented conventional and digital marketing strategies, including word-of-mouth promotion and Instagram utilization, to increase brand visibility and attract potential customers.</li>
                <li>Led and managed a creative team to produce visual content (photos and videos) while implementing zero-fee marketing strategies by encouraging customers to tag Instagram Stories, leveraging organic reach and word-of-mouth marketing to boost engagement and brand exposure.</li>
                <li>Delivered staff training and operational guidance to standardize the implementation of established SOPs, ensuring consistent service quality, operational efficiency, and compliance with business standards.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "GPB Karanganyar",
        logo: "/assets/gpb.png",
        link: "#",
        description: `
            <h4 class="font-bold mb-2 text-text">Trainer and Consultant Marketing at PT Gusti Paring Berkah 1 - Agent Gas LPG</h4>
            <p class="mb-4 text-textSecondary text-sm">
                GPB Karanganyar - Agen distributor gas LPG terpercaya di wilayah Karanganyar, melayani kebutuhan gas LPG untuk rumah tangga dan komersial.
            </p>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Delivered structured training and consultancy on comprehensive sales and marketing strategies, including sales planning, value proposition development, and integrated marketing approaches to support business growth and market competitiveness.</li>
                <li>Guided the implementation of branding and digital marketing initiatives, including sales proposal development, brand identity design (logos and uniforms), Instagram content planning, and basic SEO optimization to improve visibility and engagement.</li>
                <li>Conducted B2B market analysis and segmentation to determine customer value and sales strategies for subsidized and non-subsidized LPG products, aligning marketing activities with target business segments.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Bothie Boba",
        logo: "/assets/bothie_boba.png",
        link: "https://www.instagram.com/bothieboba.id/",
        description: `
            <h4 class="font-bold mb-2 text-text">Branch Owner | Franchise | Aug 2020 - Feb 2021</h4>
            <ul class="list-disc list-inside mb-4 text-textSecondary text-sm">
                <li>Delivered staff training and operational briefing to implement standardized franchise SOPs, ensuring consistent product quality and service excellence.</li>
                <li>Supervised daily branch operations and guided staff in executing standardized workflows, while monitoring performance against franchisor benchmarks.</li>
                <li>Evaluated operational results and staff performance based on franchise benchmarks, and implemented corrective actions to support revenue achievement and customer satisfaction.</li>
            </ul>
        `,
        isUnderConstruction: false
    },
    {
        name: "Yourbae Crafted",
        logo: "/assets/yourbae.png",
        link: "https://www.instagram.com/yourbae.crafted",
        description: "Business Owner",
        isUnderConstruction: false
    },
    {
        name: "Om Vape",
        logo: "/assets/vape.png",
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

    const [openProjectIndex, setOpenProjectIndex] = useState<number | null>(null);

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

    const handleOpenModal = (index: number) => {
        setOpenProjectIndex(index);
    };

    const handleCloseModal = () => {
        setOpenProjectIndex(null);
    };

    const showUnderConstructionToast = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent default link behavior
        toast("Under Construction", {
            icon: 'ℹ️',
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
        <section id="latest-projects" className="pt-0 lg:pt-2 bg-background relative overflow-hidden">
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
                    className="flex overflow-x-auto overflow-y-hidden space-x-4 md:space-x-6 pb-4 snap-x snap-mandatory scrollbar-thin"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    {projects.map((project, index) => (
                        <div key={index} className="relative flex-shrink-0 snap-center">
                        <motion.button
                            onClick={() => handleOpenModal(index)}
                            className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-64 md:h-64 rounded-full overflow-hidden flex items-center justify-center text-center group transition-all duration-300 shadow-xl hover:shadow-2xl cursor-pointer z-10 hover:z-20 p-0"
                            variants={itemVariants}
                            whileTap={{ scale: 0.98 }}
                        >
                            {/* Image or Text Fallback */}
                            {project.logo ? (
                                <>
                                    <motion.img
                                        src={project.logo}
                                        alt={project.name}
                                        className="absolute inset-0 w-full h-full object-contain rounded-full border-4 border-primary transition-colors duration-300"
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                    />
                                    {/* Overlay for text readability and hover effect */}
                                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity duration-300 flex items-center justify-center">
                                        <h3 className="text-sm md:text-xl font-bold text-white p-2 md:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            {project.name}
                                        </h3>
                                    </div>
                                </>
                            ) : (
                                <div className="absolute inset-0 bg-white rounded-full border-4 border-primary flex items-center justify-center p-4">
                                    <h3 className="text-sm md:text-xl font-bold text-black text-center">
                                        {project.name}
                                    </h3>
                                </div>
                            )}
                            {project.isUnderConstruction && (
                                <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center rounded-full">
                                    <span className="text-white text-center font-bold text-sm md:text-lg p-2">Under Construction</span>
                                </div>
                            )}
                        </motion.button>
                            
                            {/* Canada Flag Badge for Mobile Klinik and Cellular X - Outside button to avoid clipping */}
                            {(project.name === "Mobile Klinik" || project.name === "Cellular X") && (
                                <motion.div
                                    className="absolute top-0 right-2 sm:right-3 md:right-4 w-8 h-6 sm:w-10 sm:h-7 md:w-16 md:h-11 bg-white rounded-md border-2 border-white flex items-center justify-center shadow-xl z-20 overflow-hidden"
                                    initial={{ scale: 0, rotate: -10 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                                    style={{ 
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)'
                                    }}
                                >
                                    <img 
                                        src="/assets/canada.png" 
                                        alt="Canada Flag" 
                                        className="w-full h-full object-cover"
                                    />
                                </motion.div>
                            )}
                        </div>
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
                                {project.logo ? (
                                    <img
                                        src={project.logo}
                                        alt={project.name}
                                        className="w-24 h-24 rounded-full object-contain mb-4 border-4 border-primary"
                                    />
                                ) : (
                                    <div className="w-24 h-24 rounded-full bg-white border-4 border-primary flex items-center justify-center mb-4">
                                        <span className="text-black font-bold text-sm text-center px-2">
                                            {project.name}
                                        </span>
                                    </div>
                                )}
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
