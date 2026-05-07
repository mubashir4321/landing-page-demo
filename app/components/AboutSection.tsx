'use client';

import { motion } from 'framer-motion';
import { Shield, Award, Users, Clock } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Trusted Expertise',
    description: 'Over 15 years of experience in premium residential real estate',
  },
  {
    icon: Award,
    title: 'Award-Winning Service',
    description: 'Recognized for excellence in customer satisfaction and results',
  },
  {
    icon: Users,
    title: 'Personal Approach',
    description: 'Dedicated agents who understand your unique needs and goals',
  },
  {
    icon: Clock,
    title: 'Quick Response',
    description: '24/7 availability to answer your questions and schedule viewings',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1560518883-ce0bb9407e34?w=800&q=80"
                alt="Luxury interior"
                className="w-full h-[600px] object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-2xl p-8 max-w-xs"
            >
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-gray-600 font-medium">
                Years of Excellence in Real Estate
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose
              <span className="text-primary"> Premier Estates</span>?
            </h2>
            <p className="text-lg text-gray-600 mb-12 leading-relaxed">
              We believe finding your dream home should be an exciting journey,
              not a stressful process. Our team of experienced professionals is
              committed to making your real estate dreams a reality with
              personalized service and expert guidance every step of the way.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex flex-col"
                >
                  <div className="bg-primary/10 rounded-xl p-4 inline-block mb-4 w-fit">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
