import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Target, Award, Users, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const features = [
    {
      icon: Target,
      title: 'Visi Jelas',
      description: 'Menjadi pemimpin dalam transformasi digital dengan solusi yang berorientasi pada hasil.',
    },
    {
      icon: Award,
      title: 'Kualitas Terjamin',
      description: 'Standar tinggi dalam setiap proyek dengan tim profesional berpengalaman.',
    },
    {
      icon: Users,
      title: 'Tim Profesional',
      description: 'Didukung oleh para ahli di bidangnya dengan passion yang tinggi.',
    },
    {
      icon: TrendingUp,
      title: 'Pertumbuhan Berkelanjutan',
      description: 'Komitmen untuk terus berinovasi dan berkembang bersama klien.',
    },
  ];

  return (
    <section id="about" ref={ref} className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1580920461931-fcb03a940df5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW13b3JrfGVufDF8fHx8MTc2MjkzNjY2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team Working"
                className="rounded-lg shadow-2xl w-full"
              />
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-lg shadow-xl"
              >
                <div className="text-4xl mb-1">15+</div>
                <div className="text-sm">Tahun Pengalaman</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-6">
                Tentang Kami
              </div>
              <h2 className="text-gray-900 mb-6">
                Solusi Terpercaya untuk Bisnis Modern
              </h2>
              <p className="text-gray-600 mb-6">
                InnovateCo didirikan dengan misi untuk membantu perusahaan menghadapi tantangan era digital. Kami percaya bahwa setiap bisnis memiliki potensi untuk berkembang dengan strategi dan teknologi yang tepat.
              </p>
              <p className="text-gray-600 mb-8">
                Dengan pengalaman lebih dari 15 tahun dan tim yang berdedikasi, kami telah membantu ratusan perusahaan mencapai transformasi digital yang sukses.
              </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
