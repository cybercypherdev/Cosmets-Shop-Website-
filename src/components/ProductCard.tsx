import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  inStock: boolean;
}

export function ProductCard({ name, price, image, category, rating, inStock }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="backdrop-blur-lg bg-white/60 rounded-2xl overflow-hidden border border-[#800020]/10 hover:border-[#800020]/30 transition-all duration-300 hover:shadow-xl">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Overlay Actions */}
          <div
            className={`absolute inset-0 bg-gradient-to-t from-[#800020]/80 to-transparent flex items-end justify-center pb-4 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <button className="px-6 py-3 bg-[#D4AF37] text-[#800020] rounded-full hover:bg-[#FFD700] transition-colors flex items-center gap-2 shadow-lg">
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>

          {/* Badge */}
          {!inStock && (
            <div className="absolute top-4 left-4 px-3 py-1 backdrop-blur-md bg-gray-900/70 text-white text-xs rounded-full">
              Out of Stock
            </div>
          )}
          {inStock && category && (
            <div className="absolute top-4 left-4 px-3 py-1 backdrop-blur-md bg-[#800020]/70 text-white text-xs rounded-full">
              {category}
            </div>
          )}

          {/* Like Button */}
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="absolute top-4 right-4 w-10 h-10 backdrop-blur-md bg-white/70 hover:bg-white rounded-full flex items-center justify-center transition-all"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isLiked ? 'fill-[#800020] text-[#800020]' : 'text-gray-600'
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-gray-900 mb-2 line-clamp-2">{name}</h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rating
                    ? 'fill-[#D4AF37] text-[#D4AF37]'
                    : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-sm text-gray-600 ml-1">({rating}.0)</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <span className="text-2xl text-[#800020]">
              KSh {price.toLocaleString()}
            </span>
            <button className="w-10 h-10 bg-[#800020]/10 hover:bg-[#800020] hover:text-white text-[#800020] rounded-full flex items-center justify-center transition-all">
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
