import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import SeriesCard from '@/components/SeriesCard';
import { seriesData } from '@/data/seriesData';

const SeriesList = () => {
  return (
    <Layout>
      <section className="py-12 min-h-screen">
        <div className="container mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Card Series
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of {seriesData.length} unique series, each bringing 
              the magic of Studio Ghibli to life
            </p>
          </motion.div>

          {/* Series Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {seriesData.map((series, index) => (
              <SeriesCard key={series.id} series={series} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SeriesList;
