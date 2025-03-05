import { motion } from 'framer-motion';

// Product card with interactive hover effects
export default function ProductCard({ name, price, image }) {
  return (
    <motion.div 
      // Subtle hover and interaction effects
      whileHover={{ 
        scale: 1.05,
        boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)'
      }}
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Product Image with hover effect */}
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{name}</h3>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-accent-blue">${price.toFixed(2)}</span>
          <button className="bg-neutral-text text-white px-4 py-2 rounded-full hover:bg-accent-orange transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
