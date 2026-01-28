import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { isVideoUrl } from '../utils/media';

interface LightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ images, currentIndex, isOpen, onClose, onNext, onPrev }) => {
  // All hooks must be called unconditionally at the top level
  const [isLoading, setIsLoading] = React.useState(true);

  // Reset loading state when currentMedia changes
  React.useEffect(() => {
    if (isOpen && images.length > 0) { // Only set loading if lightbox is open and has media
      setIsLoading(true);
    }
  }, [currentIndex, isOpen, images.length]); // Depend on currentIndex, isOpen, and images.length

  // Conditional return after hooks are called
  if (!isOpen || images.length === 0) return null;

  const currentMedia = images[currentIndex];
  const hasMultipleMedia = images.length > 1;
  const isCurrentMediaVideo = isVideoUrl(currentMedia);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="relative max-w-4xl max-h-[90vh] w-full h-auto bg-surface rounded-lg shadow-2xl flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-text hover:text-primary transition-colors duration-200 z-10 p-2 rounded-full bg-surface/50 hover:bg-surface"
              aria-label="Close Lightbox"
            >
              <X size={24} />
            </button>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-surface/70 rounded-lg"
              >
                <motion.div
                  className="w-12 h-12 border-4 border-t-4 border-primary border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  aria-label="Loading media"
                />
              </motion.div>
            )}

            {isCurrentMediaVideo ? (
              <video
                src={currentMedia}
                controls
                autoPlay
                loop
                muted
                className={`max-w-full max-h-[80vh] object-contain rounded-lg ${isLoading ? 'hidden' : 'block'}`}
                aria-label={`Achievement video ${currentIndex + 1}`}
                onLoadedData={() => setIsLoading(false)}
                onError={() => setIsLoading(false)}
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={currentMedia}
                alt={`Achievement image ${currentIndex + 1}`}
                className={`max-w-full max-h-[80vh] object-contain rounded-lg ${isLoading ? 'hidden' : 'block'}`}
                onLoad={() => setIsLoading(false)}
                onError={() => setIsLoading(false)}
              />
            )}

            {hasMultipleMedia && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); onPrev(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-text hover:text-primary transition-colors duration-200 p-2 rounded-full bg-surface/50 hover:bg-surface disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={currentIndex === 0}
                  aria-label="Previous media"
                >
                  <ChevronLeft size={32} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); onNext(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text hover:text-primary transition-colors duration-200 p-2 rounded-full bg-surface/50 hover:bg-surface disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={currentIndex === images.length - 1}
                  aria-label="Next media"
                >
                  <ChevronRight size={32} />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
