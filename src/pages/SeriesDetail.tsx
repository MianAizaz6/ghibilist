import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Layout from '@/components/Layout';
import { getSeriesBySlug } from '@/data/seriesData';
import { useEffect } from 'react';

const SeriesDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const series = slug ? getSeriesBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!series) {
    return <Navigate to="/series" replace />;
  }

  // 👉 FIRST IMAGE (MAIN DISPLAY)
  const mainImage = series.images?.[0];

  console.log('333333', `/assets/${series.slug}/${mainImage}`);



  return (
    <Layout>
      <section className="py-12 min-h-screen">
        <div className="container mx-auto px-4">

          {/* BACK */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <Link
              to="/series"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              <ArrowLeft className="h-5 w-5" />
              Back to Series
            </Link>
          </motion.div>

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-3">
              {series.name}
            </h1>

            <p className="text-lg text-muted-foreground mb-2">
              {series.description}
            </p>
          </motion.div>

          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full px-4 sm:px-10 md:px-16 lg:px-24"
          >
            <div className="rounded-xl shadow-lg overflow-hidden bg-white">
              <img
                src={new URL(`../assets/series/${series.slug}/${mainImage}`, import.meta.url).href}
                alt={series.name}
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </motion.div>

        </div>
      </section>
    </Layout>
  );
};

export default SeriesDetail;


































// import { useParams, Link, Navigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { ArrowLeft } from 'lucide-react';
// import Layout from '@/components/Layout';
// import Gallery from '@/components/Gallery';
// import { getSeriesBySlug } from '@/data/seriesData';

// const SeriesDetail = () => {
//   const { slug } = useParams<{ slug: string }>();
//   const series = slug ? getSeriesBySlug(slug) : undefined;

//   if (!series) {
//     return <Navigate to="/series" replace />;
//   }

//   return (
//     <Layout>
//       <section className="py-12 min-h-screen">
//         <div className="container mx-auto px-4">
//           {/* Back Button */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.3 }}
//             className="mb-8"
//           >
//             <Link
//               to="/series"
//               className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
//             >
//               <ArrowLeft className="h-5 w-5" />
//               Back to Series
//             </Link>
//           </motion.div>

//           {/* Header */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="mb-10"
//           >
//             <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-3">
//               {series.name}
//             </h1>
//             <p className="text-lg text-muted-foreground mb-2">
//               {series.description}
//             </p>
//             <p className="text-sm text-muted-foreground">
//               {series.imageCount} {series.imageCount === 1 ? 'card' : 'cards'} in this collection
//             </p>
//           </motion.div>

//           {/* Gallery */}
//           <Gallery images={series.images} seriesName={series.name} seriesSlug={series.slug} />
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default SeriesDetail;
