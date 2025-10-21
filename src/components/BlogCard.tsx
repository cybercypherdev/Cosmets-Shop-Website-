import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

export function BlogCard({ title, excerpt, image, date, author, category }: BlogCardProps) {
  return (
    <article className="group backdrop-blur-lg bg-white/60 rounded-2xl overflow-hidden border border-[#800020]/10 hover:border-[#800020]/30 transition-all duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#800020]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 backdrop-blur-md bg-[#D4AF37]/90 text-[#800020] text-xs rounded-full">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Meta */}
        <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span>{author}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl text-gray-900 mb-3 group-hover:text-[#800020] transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3">{excerpt}</p>

        {/* Read More */}
        <button className="flex items-center gap-2 text-[#800020] hover:text-[#D4AF37] transition-colors group/button">
          <span>Read More</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover/button:translate-x-1" />
        </button>
      </div>
    </article>
  );
}
