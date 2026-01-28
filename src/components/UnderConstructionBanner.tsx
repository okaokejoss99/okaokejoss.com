import React from 'react';
import { motion } from 'framer-motion';

// Ganti tag <img> dengan kode SVG langsung sebagai komponen React
const PrayingHandsSVG = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 72 72"
    className="inline-block w-4 h-4 ml-1 -mt-1"
    aria-hidden="true"
  >
    <path fill="#e27022" d="M12.983 23.957a1.002 1.002 0 0 0-.895.556c-4.14 8.783-6.177 15.688-6.096 20.353.056 3.238 1.492 5.372 3.654 6.945 2.502 1.838 6.447 2.656 12.001 2.656 5.542 0 9.475-.808 11.967-2.634 2.146-1.564 3.568-3.69 3.626-6.883.08-4.662-1.954-11.55-6.11-20.306a1.002 1.002 0 0 0-.88-.564c-.39-.015-.75.215-.895.556-4.14 8.783-6.177 15.688-6.096 20.353.056 3.238 1.492 5.372 3.654 6.945 2.502 1.838 6.447 2.656 12.001 2.656 5.542 0 9.475-.808 11.967-2.634 2.146-1.564 3.568-3.69 3.626-6.883.08-4.662-1.954-11.55-6.11-20.306a1.002 1.002 0 0 0-.88-.564c-.39-.015-.75.215-.895.556-4.14 8.783-6.177 15.688-6.096 20.353.056 3.238 1.492 5.372 3.654 6.945 2.502 1.838 6.447 2.656 12.001 2.656 5.542 0 9.475-.808 11.967-2.634 2.146-1.564 3.568-3.69 3.626-6.883.08-4.662-1.954-11.55-6.11-20.306a1.002 1.002 0 0 0-.88-.564c-.39-.015-.75.215-.895.556-4.14 8.783-6.177 15.688-6.096 20.353.056 3.238 1.492 5.372 3.654 6.945 2.502 1.838 6.447 2.656 12.001 2.656 5.542 0 9.475-.808 11.967-2.634 2.146-1.564 3.568-3.69 3.626-6.883.08-4.662-1.954-11.55-6.11-20.306a1.002 1.002 0 0 0-.88-.564c-.39-.015-.75.215-.895.556z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path fill="#5c91f1" d="M36.002 22.996c-1.393.308-2.654.743-3.79 1.288-1.503.738-2.71 1.636-3.63 2.645-.92.99-1.583 2.103-2.022 3.32-.439 1.217-.658 2.55-.658 3.992a6.494 6.494 0 0 0 .546 2.946c.551 1.405 1.488 2.57 2.81 3.493 1.321.923 2.871 1.433 4.656 1.53c1.78.097 3.585-.183 5.418-.84 1.832-.656 3.676-1.84 5.53-3.535 1.855-1.696 3.522-3.864 5.006-6.505a.99.99 0 0 0-.306-1.077c-1.483-1.693-3.23-2.92-5.244-3.791-2.015-.87-4.137-1.306-6.368-1.306-2.235 0-4.35.437-6.353 1.31-2.003.874-3.743 2.096-5.203 3.774a.99.99 0 0 0-.306 1.077c1.483 1.693 3.23 2.92 5.244 3.791 2.015.87 4.137 1.306 6.368 1.306 2.235 0 4.35-.437 6.353-1.31 2.003-.874 3.743-2.096 5.203-3.774a.99.99 0 0 0-.306-1.077c-1.483-1.693-3.23-2.92-5.244-3.791-2.015-.87-4.137-1.306-6.368-1.306z" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const UnderConstructionBanner = () => {
  return (
    <motion.div
      className="fixed bottom-11 lg:px-11 lg:py-3 lg:bottom-24 lg:right-[-80px]  right-[-60px] z-[999] bg-orange-500 text-white py-2 px-12 lg:w-96 shadow-lg transform -rotate-45"
      initial={{ x: 200, opacity: 0 }}
      animate={{
        x: 0,
        opacity: 1,
        y: [0, -1, 0, 1, 0],
        rotate: [-45, -46, -45, -44, -45]
      }}
      transition={{ duration: 0.8, delay: 2, type: "spring", stiffness: 100 }}
    >
      <span className="font-bold text-[0.6rem] lg:text-[0.9rem] uppercase tracking-wider flex items-center lg:justify-center">
    <img src="https://openmoji.org/php/download_asset.php?type=emoji&emoji_hexcode=1F64F&emoji_variant=color" className='w-6 hidden sm:inline-block mr-2' />
    {/* Tambahkan tracking-widest di sini */}
    <p className="tracking-widest">Under Construction</p> 
    {/* <PrayingHandsSVG /> */}
    <img src="https://openmoji.org/php/download_asset.php?type=emoji&emoji_hexcode=1F64F&emoji_variant=color" className='w-6 ml-2' />
</span>
    </motion.div>
  );
};

export default UnderConstructionBanner;