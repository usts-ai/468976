import React from 'react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  image: string;
  name: string;
  category: string;
  price: string;
  distance: string;
  rating: number;
  delay?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  image, 
  name, 
  category, 
  price, 
  distance, 
  rating,
  delay = 0 
}) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
    >
      <div className="relative overflow-hidden h-48 sm:h-64">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-3 right-3">
          <motion.div
            className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg"
            whileHover={{ scale: 1.1 }}
          >
            <span className="text-sm font-bold text-indigo-600">{price}</span>
          </motion.div>
        </div>
        <div className="absolute bottom-3 left-3">
          <motion.div
            className="bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center space-x-1">
              <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs text-white font-semibold">{rating}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-indigo-600 font-semibold bg-indigo-50 px-3 py-1 rounded-full">
            {category}
          </span>
          <div className="flex items-center space-x-1 text-gray-500">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-xs">{distance}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base line-clamp-2 group-hover:text-indigo-600 transition-colors">
          {name}
        </h3>

        <motion.button
          className="w-full mt-3 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Voir les d?tails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
