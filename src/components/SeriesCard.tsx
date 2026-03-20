import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { SeriesInfo } from '@/data/seriesData';


interface SeriesCardProps {
  series: SeriesInfo;
  index: number;
}

const SeriesCard = ({ series, index }: SeriesCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        ease: 'easeOut'
      }}
    >
      <Link
        to={`/series/${series.slug}`}
        className="group block"
      >
        <article className="ghibli-card overflow-hidden">
          <div className="aspect-[3/4] overflow-hidden">
            <img
              src={new URL(`../assets/series/${series.slug}/${series.images[0]}`, import.meta.url).href}
              alt={`${series.name} series cover`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <div className="p-4">
            <h3 className="font-bold text-lg text-card-foreground group-hover:text-primary transition-colors">
              {series.name}
            </h3>
            {/* <p className="text-sm text-muted-foreground mt-1">
              {series.imageCount} {series.imageCount === 1 ? 'card' : 'cards'}
            </p> */}
          </div>
        </article>
      </Link>
    </motion.div>
  );
};

export default SeriesCard;
