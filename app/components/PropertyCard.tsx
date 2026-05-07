'use client';

import { motion } from 'framer-motion';
import { Bed, Bath, Square, MapPin, Heart } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  tag?: string;
}

interface PropertyCardProps {
  property: Property;
  index: number;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="property-card bg-white rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
    >
      {/* Image Container */}
      <div className="image-container relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Tag */}
        {property.tag && (
          <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1.5 rounded-full text-sm font-semibold">
            {property.tag}
          </div>
        )}

        {/* Favorite Button */}
        <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors duration-300">
          <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors duration-300" />
        </button>

        {/* Hover Overlay */}
        <div className="card-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center pb-6">
          <button className="bg-white text-primary px-6 py-2.5 rounded-full font-medium hover:bg-accent hover:text-white transition-all duration-300">
            View Details
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors duration-300">
            {property.title}
          </h3>
          <p className="text-2xl font-bold text-primary whitespace-nowrap ml-4">
            {property.price}
          </p>
        </div>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
          <p className="text-sm">{property.location}</p>
        </div>

        {/* Property Details */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2 text-gray-600">
            <Bed className="w-5 h-5" />
            <span className="text-sm">{property.beds} Beds</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Bath className="w-5 h-5" />
            <span className="text-sm">{property.baths} Baths</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <Square className="w-5 h-5" />
            <span className="text-sm">{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
