import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Code, Smartphone, BarChart, Cloud, Shield, Zap } from 'lucide-react';

export function Services() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const services = [
    {
      icon: Code,
      title: 'Pengembangan Web',
      description: 'Solusi web custom yang responsif dan scalable untuk kebutuhan bisnis Anda.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Smartphone,
      title: 'Aplikasi Mobile',
      description: 'Aplikasi mobile native dan cross-platform yang user-friendly dan powerful.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: BarChart,
      title: 'Analitik & BI',
      description: 'Dashboard dan sistem analitik untuk mengubah data menjadi insight berharga.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Migrasi dan manajemen infrastruktur cloud yang aman dan efisien.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Shield,
      title: 'Keamanan Cyber',
      description: 'Perlindungan komprehensif untuk aset digital dan data perusahaan Anda.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'Konsultasi IT',
      description: 'Strategi teknologi yang tepat untuk mendorong pertumbuhan bisnis Anda.',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <section id="services" ref={ref} className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-6">
            Layanan Kami
          </div>
          <h2 className="text-gray-900 mb-6">
            Solusi Komprehensif untuk Kebutuhan Digital Anda
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Kami menawarkan berbagai layanan teknologi yang dirancang untuk membantu bisnis Anda berkembang di era digital.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full border border-gray-100">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300`} />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-6 relative z-10`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-gray-900 mb-3 relative z-10">{service.title}</h3>
                <p className="text-gray-600 relative z-10">{service.description}</p>

                {/* Animated Arrow */}
                <motion.div
                  initial={{ x: 0, opacity: 0 }}
                  whileHover={{ x: 10, opacity: 1 }}
                  className="mt-4 text-blue-600 flex items-center gap-2"
                >
                  <span>Pelajari lebih lanjut</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-6">
            Tidak menemukan layanan yang Anda butuhkan? Hubungi kami untuk solusi custom.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Konsultasi Gratis
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
