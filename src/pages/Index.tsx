import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import { Leaf, Sparkles, Heart } from 'lucide-react';

const Index = () => {
  const features = [
    {
      icon: Leaf,
      title: 'Nature Inspired',
      description: 'Every card captures the serene beauty of Ghibli\'s natural worlds',
    },
    {
      icon: Sparkles,
      title: 'Magical Moments',
      description: 'Relive the enchanting scenes from your favorite films',
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Curated collections celebrating Studio Ghibli\'s artistry',
    },
  ];

  return (
    <Layout>
      <Hero />
      
      {/* Introduction Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Welcome to the Collection
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Ghiblist brings together beautiful trading card collections inspired by 
              Studio Ghibli's magical universe. From the enchanted forests of Princess 
              Mononoke to the floating castles of Howl's Moving Castle, each series 
              captures the wonder and artistry that makes Ghibli films timeless.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="ghibli-card p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Decorative Section */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-lg text-foreground/70 italic"
          >
            "Many of my movies have strong female leads - brave, self-sufficient girls 
            that don't think twice about fighting for what they believe in with all their heart."
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-sm text-muted-foreground"
          >
            — Hayao Miyazaki
          </motion.p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
