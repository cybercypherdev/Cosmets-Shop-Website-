import { ChevronLeft, ChevronRight, ShoppingBag, MapPin, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeroProps {
  onNavigate: (section: string) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1655902588583-f7f2dab6b6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
      title: 'Elevate Your Beauty',
      subtitle: 'Premium beauty products and home appliances',
      cta: 'Shop Now',
    },
    {
      image: 'https://images.unsplash.com/photo-1624574966266-1cdd65b74500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
      title: 'Discover Your Glow',
      subtitle: 'Expert-curated beauty essentials',
      cta: 'Explore Collection',
    },
    {
      image: 'https://images.unsplash.com/photo-1654973433534-1238e06f6b38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
      title: 'Luxury Meets Affordability',
      subtitle: 'Quality products for every beauty need',
      cta: 'View Products',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#800020]/90 via-[#800020]/70 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl backdrop-blur-md bg-white/10 p-8 md:p-12 rounded-3xl border border-white/20 shadow-2xl">
                <h1 className="text-4xl md:text-6xl text-white mb-4">
                  {slide.title}
                </h1>
                <p className="text-xl text-white/90 mb-8">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => onNavigate('shop')}
                    className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#800020] rounded-full hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    {slide.cta}
                  </button>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="px-8 py-4 backdrop-blur-md bg-white/20 text-white rounded-full border-2 border-white/30 hover:bg-white/30 transition-all flex items-center gap-2"
                  >
                    <MapPin className="w-5 h-5" />
                    Visit Our Store
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 backdrop-blur-md bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all border border-white/30"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 backdrop-blur-md bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all border border-white/30"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'w-12 bg-[#D4AF37]'
                : 'w-2 bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
