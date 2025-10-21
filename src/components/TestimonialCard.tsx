import { Star, Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  location: string;
  image: string;
  rating: number;
  text: string;
}

export function TestimonialCard({ name, location, image, rating, text }: TestimonialCardProps) {
  return (
    <div className="backdrop-blur-xl bg-white/60 rounded-2xl p-8 border border-[#800020]/10 shadow-lg mx-2">
      <div className="flex items-start gap-4 mb-6">
        {/* Avatar */}
        <img
          src={image}
          alt={name}
          className="w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37]"
        />
        
        <div className="flex-1">
          <h4 className="text-lg text-gray-900">{name}</h4>
          <p className="text-sm text-gray-600">{location}</p>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mt-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rating ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Quote Icon */}
        <Quote className="w-8 h-8 text-[#D4AF37]/30" />
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-700 italic leading-relaxed">{text}</p>
    </div>
  );
}
