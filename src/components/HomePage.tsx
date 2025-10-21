import { Hero } from './Hero';
import { CategoryCard } from './CategoryCard';
import { ProductCard } from './ProductCard';
import { TestimonialCard } from './TestimonialCard';
import { Sparkles, Droplet, Wind, Zap, Award, ShieldCheck, Truck, HeadphonesIcon } from 'lucide-react';

interface HomePageProps {
  onNavigate: (section: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const categories = [
    {
      icon: Sparkles,
      title: 'Beauty Products',
      description: 'Premium cosmetics and makeup',
      image: 'https://images.unsplash.com/photo-1624574966266-1cdd65b74500?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    },
    {
      icon: Droplet,
      title: 'Hair Care',
      description: 'Professional hair treatments',
      image: 'https://images.unsplash.com/photo-1717160675489-7779f2c91999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    },
    {
      icon: Wind,
      title: 'Skin Care',
      description: 'Natural beauty essentials',
      image: 'https://images.unsplash.com/photo-1615165558255-519ba3990ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    },
    {
      icon: Zap,
      title: 'Home Appliances',
      description: 'Quality home essentials',
      image: 'https://images.unsplash.com/photo-1743684456567-a3d32dbf702e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Luxury Face Cream Set',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1615165558255-519ba3990ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Skin Care',
      rating: 5,
      inStock: true,
    },
    {
      id: 2,
      name: 'Professional Hair Dryer',
      price: 4200,
      image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Appliances',
      rating: 4,
      inStock: true,
    },
    {
      id: 3,
      name: 'Premium Makeup Kit',
      price: 5800,
      image: 'https://images.unsplash.com/photo-1654973433534-1238e06f6b38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Beauty',
      rating: 5,
      inStock: true,
    },
    {
      id: 4,
      name: 'Organic Hair Treatment',
      price: 2900,
      image: 'https://images.unsplash.com/photo-1717160675489-7779f2c91999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
      category: 'Hair Care',
      rating: 4,
      inStock: true,
    },
  ];

  const testimonials = [
    {
      name: 'Amina Mwangi',
      location: 'Nairobi, Kenya',
      image: 'https://images.unsplash.com/photo-1655902588583-f7f2dab6b6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      rating: 5,
      text: 'House of Beauty Africa has the best selection of beauty products in Nairobi. The staff is knowledgeable and the prices are fair. Highly recommend!',
    },
    {
      name: 'Grace Ochieng',
      location: 'Kilimani, Nairobi',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      rating: 5,
      text: 'I love shopping at HOBA! They have authentic products and the customer service is exceptional. My go-to store for all my beauty needs.',
    },
    {
      name: 'Sarah Kamau',
      location: 'Westlands, Nairobi',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200',
      rating: 4,
      text: 'Great variety of products and convenient location. The loyalty program is a nice bonus. Will definitely keep coming back!',
    },
  ];

  const features = [
    {
      icon: Award,
      title: 'Authentic Products',
      description: 'Only genuine, quality items',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Payments',
      description: 'M-Pesa & Airtel Money',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Same-day delivery in Nairobi',
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Support',
      description: 'Always here to help',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <Hero onNavigate={onNavigate} />

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600">Discover our curated collections</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <CategoryCard
                key={index}
                {...category}
                onClick={() => onNavigate('shop')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">Our bestsellers handpicked for you</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('shop')}
              className="px-8 py-4 bg-gradient-to-r from-[#800020] to-[#600018] text-white rounded-full hover:shadow-xl transform hover:scale-105 transition-all"
            >
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gradient-to-br from-[#800020] to-[#600018] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="backdrop-blur-xl bg-white/10 p-6 rounded-2xl border border-white/20 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-[#800020]" />
                </div>
                <h3 className="text-xl mb-2">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Real experiences from real people</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#800020]/95 to-[#800020]/80" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6">Join Our Loyalty Program</h2>
          <p className="text-xl mb-8 text-white/90">
            Earn points with every purchase and enjoy exclusive discounts and early access to new products
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#800020] rounded-full hover:shadow-xl transform hover:scale-105 transition-all">
            Sign Up Now
          </button>
        </div>
      </section>
    </div>
  );
}
