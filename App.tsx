import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GiftBox from './components/GiftBox';
import PetalConfetti from './components/PetalConfetti';

const App: React.FC = () => {
  // 'idle' = boîte fermée
  // 'opening' = animation d'ouverture (couvercle qui saute)
  // 'open' = boîte disparue, message affiché en permanence
  const [stage, setStage] = useState<'idle' | 'opening' | 'open'>('idle');
  const [showNotification, setShowNotification] = useState(false);

  const handleOpen = () => {
    if (stage === 'idle') {
      setStage('opening');
      // On attend que l'animation du couvercle se termine (env. 1.2s) avant de faire disparaître la boîte
      setTimeout(() => {
        setStage('open');
      }, 1200);
    }
  };

  useEffect(() => {
    let tShow: ReturnType<typeof setTimeout> | undefined;
    let tHide: ReturnType<typeof setTimeout> | undefined;
    if (stage === 'open') {
      // Retarder l'apparition jusqu'à la fin des autres animations
      // La carte/message ont des delays entre 1.2s et ~2.2s; on utilise 2.4s pour être sûr
      const NOTIF_DELAY = 3400;
      const NOTIF_DURATION = 7500; // durée d'affichage une fois visible
      tShow = setTimeout(() => setShowNotification(true), NOTIF_DELAY);
      tHide = setTimeout(() => setShowNotification(false), NOTIF_DELAY + NOTIF_DURATION);
    }
    return () => {
      if (tShow) clearTimeout(tShow);
      if (tHide) clearTimeout(tHide);
    };
  }, [stage]);

  return (
    <div className="min-h-screen w-full bg-gradient-to-t from-pink-100 via-pink-200 to-rose-100 flex flex-col items-center justify-center overflow-hidden relative selection:bg-rose-300">
      
      {/* Pluie de pétales dès que l'animation commence */}
      <PetalConfetti isActive={stage !== 'idle'} />

      <main className="z-10 flex flex-col items-center justify-center w-full max-w-4xl px-4 min-h-[400px]">
        
        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <motion.div
              key="gift-box-container"
              exit={{ 
                opacity: 0, 
                scale: 0.9, 
                filter: "blur(10px)",
                transition: { duration: 0.8, ease: "easeInOut" } 
              }}
              className="flex items-center justify-center"
            >
              <GiftBox isOpen={stage === 'opening'} onClick={handleOpen} />
            </motion.div>
          ) : (
            <motion.div
              key="birthday-message"
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ 
                scale: 1, 
                opacity: 1, 
                y: 0, 
              }}
              transition={{ 
                type: "spring", 
                stiffness: 100, 
                damping: 20,
                duration: 1
              }}
              className="text-center relative z-20"
            >
              {/* Photo affichée au-dessus du texte. Placez votre image à `public/photo.jpg` */}
              <motion.img
                src="/photo.jpg"
                alt="Photo"
                className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover mx-auto mb-6 shadow-xl border-4 border-white/60"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8, type: 'spring' }}
              />
              <h1 className="font-cursive text-5xl md:text-7xl lg:text-8xl text-rose-600 drop-shadow-md mb-4">
                Joyeux Anniversaire
              </h1>
              <motion.h2 
                className="font-cursive text-4xl md:text-6xl lg:text-7xl text-rose-500 drop-shadow-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
              >
                Minette Polette
              </motion.h2>

              <motion.div 
                className="mt-8 p-6 bg-white/40 backdrop-blur-sm rounded-xl border border-white/50 shadow-xl max-w-lg mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
              >
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
                  Que cette journée soit remplie de magie, de surprises et de bonheur.
                </p>
                <div className="mt-4 text-4xl flex justify-center gap-4">
                  <span className="animate-pulse">💖</span>
                  <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>🌸</span>
                  <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>🎁</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

          {/* Notification toast */}
          <AnimatePresence>
            {showNotification && (
              <motion.div
                initial={{ opacity: 0, y: -20, x: '-50%' }}
                animate={{ opacity: 1, y: 0, x: '-50%' }}
                exit={{ opacity: 0, y: -20, x: '-50%' }}
                transition={{ duration: 0.35 }}
                className="fixed top-8 left-1/2 z-50 w-[90vw]"
              >
                <div className="w-full flex items-center justify-center bg-white/95 text-rose-700 px-6 py-3 rounded-full shadow-xl border border-rose-100">
                  <div className="text-center text-sm w-full">Send ton OM si tu n'as pas OM tu laisse et puis c'est tout😂😏</div>
                  <button
                    onClick={() => setShowNotification(false)}
                    className="ml-3 text-rose-500 hover:text-rose-700 font-semibold"
                    aria-label="Close notification"
                  >
                    ×
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

      </main>

      <footer className="absolute bottom-4 text-rose-400 text-sm font-light opacity-60">
        Fait avec tout mes poumons ❤️‍🔥
      </footer>

    </div>
  );
};

export default App;