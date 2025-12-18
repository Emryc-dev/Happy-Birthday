import React from 'react';
import { motion, Variants } from 'framer-motion';

interface GiftBoxProps {
  isOpen: boolean;
  onClick: () => void;
}

const boxVariants: Variants = {
  closed: { scale: 1, rotate: 0 },
  hover: { scale: 1.05, rotate: [0, -2, 2, -2, 2, 0], transition: { duration: 0.5 } },
  opened: { scale: 1 }, // Removed y translation to keep it centered for the exit animation
};

const lidVariants: Variants = {
  closed: { y: 0, rotate: 0 },
  opened: { 
    y: -200, // Higher jump
    rotate: -20, 
    x: 40, 
    opacity: 0,
    transition: { duration: 1, ease: "circOut" } 
  },
};

const GiftBox: React.FC<GiftBoxProps> = ({ isOpen, onClick }) => {
  return (
    <div className="relative flex justify-center items-center cursor-pointer group" onClick={onClick}>
      <motion.div
        className="relative w-48 h-48 sm:w-64 sm:h-64"
        initial="closed"
        animate={isOpen ? "opened" : "closed"}
        whileHover={!isOpen ? "hover" : ""}
        variants={boxVariants}
      >
        {/* Box Body */}
        <div className="absolute bottom-0 w-full h-4/5 bg-gradient-to-br from-rose-500 to-rose-700 rounded-b-lg shadow-2xl overflow-hidden z-10">
          {/* Ribbon Vertical */}
          <div className="absolute left-1/2 -translate-x-1/2 w-8 sm:w-12 h-full bg-yellow-300 border-x border-yellow-400/30"></div>
        </div>

        {/* Box Lid */}
        <motion.div
          className="absolute top-4 w-[110%] -left-[5%] h-1/4 z-20 origin-bottom-left"
          variants={lidVariants}
        >
          <div className="w-full h-full bg-rose-600 rounded-lg shadow-lg relative">
             {/* Ribbon Horizontal on Lid */}
             <div className="absolute left-1/2 -translate-x-1/2 w-8 sm:w-12 h-full bg-yellow-300 border-x border-yellow-400/30"></div>
             
             {/* Bow */}
             <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-8 sm:w-20 sm:h-10">
               <div className="absolute left-0 top-0 w-1/2 h-full border-4 border-yellow-300 rounded-l-full bg-yellow-300 rounded-tr-full origin-right rotate-[-15deg]"></div>
               <div className="absolute right-0 top-0 w-1/2 h-full border-4 border-yellow-300 rounded-r-full bg-yellow-300 rounded-tl-full origin-left rotate-[15deg]"></div>
               <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 bg-yellow-400 rounded-full z-10 shadow-sm"></div>
             </div>
          </div>
        </motion.div>
        
        {/* Shadow underneath */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-black/20 blur-md rounded-[50%] z-0"></div>
        
        {/* Click Prompt */}
        {!isOpen && (
           <motion.p 
             className="absolute -bottom-16 w-full text-center text-rose-800 font-semibold text-lg opacity-80"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1, duration: 1 }}
           >
             Clique-moi !
           </motion.p>
        )}
      </motion.div>
    </div>
  );
};

export default GiftBox;