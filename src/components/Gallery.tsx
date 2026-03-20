import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from './Lightbox';


interface GalleryProps {
  images: string[];
  seriesName: string;
  seriesSlug: string;
}

const Gallery = ({ images, seriesName, seriesSlug }: GalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < images.length - 1 ? prev + 1 : prev));
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {images.map((image, index) => (
          <motion.button
            key={image}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.3,
              delay: Math.min(index * 0.02, 0.5),
              ease: 'easeOut'
            }}
            onClick={() => openLightbox(index)}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl ghibli-card focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label={`View ${seriesName} card ${index + 1}`}
          >
            <img
              src={new URL(`../assets/series/${seriesSlug}/${image}`, import.meta.url).href}
              alt={`${seriesName} - ${image}`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />
          </motion.button>
        ))}
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={new URL(`../assets/series/${seriesSlug}/${images[currentIndex]}`, import.meta.url).href}
        imageAlt={`${seriesName} - ${images[currentIndex]}`}
        onPrev={goToPrev}
        onNext={goToNext}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < images.length - 1}
      />
    </>
  );
};

export default Gallery;
