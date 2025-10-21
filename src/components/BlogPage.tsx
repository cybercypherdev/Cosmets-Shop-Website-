import { BlogCard } from './BlogCard';
import { Sparkles, Droplet, Wind, Book } from 'lucide-react';

export function BlogPage() {
  const categories = [
    { icon: Sparkles, label: 'Beauty Tips', count: 12 },
    { icon: Droplet, label: 'Hair Care', count: 8 },
    { icon: Wind, label: 'Skin Care', count: 15 },
    { icon: Book, label: 'Product Reviews', count: 10 },
  ];

  const blogPosts = [
    {
      title: '10 Essential Skincare Tips for Glowing Skin',
      excerpt: 'Discover the daily habits and products that will transform your skin and give you that natural, healthy glow you\'ve always wanted.',
      image: 'https://images.unsplash.com/photo-1615165558255-519ba3990ac1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      date: 'Oct 15, 2025',
      author: 'HOBA Team',
      category: 'Skin Care',
    },
    {
      title: 'How to Choose the Right Hair Products',
      excerpt: 'Learn how to identify your hair type and select the perfect products for your unique needs, from shampoos to styling products.',
      image: 'https://images.unsplash.com/photo-1717160675489-7779f2c91999?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      date: 'Oct 12, 2025',
      author: 'Grace Ochieng',
      category: 'Hair Care',
    },
    {
      title: 'The Ultimate Guide to Natural Beauty',
      excerpt: 'Embrace your natural beauty with these tips and tricks for using organic and natural products in your daily routine.',
      image: 'https://images.unsplash.com/photo-1655902588583-f7f2dab6b6a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      date: 'Oct 10, 2025',
      author: 'Amina Mwangi',
      category: 'Beauty Tips',
    },
    {
      title: 'Top 5 Home Appliances Every Beauty Enthusiast Needs',
      excerpt: 'From hair dryers to facial steamers, discover the must-have appliances that will elevate your beauty routine at home.',
      image: 'https://images.unsplash.com/photo-1743684456567-a3d32dbf702e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      date: 'Oct 8, 2025',
      author: 'HOBA Team',
      category: 'Product Reviews',
    },
    {
      title: 'Winter Skincare: Protect Your Skin This Season',
      excerpt: 'The cooler months can be tough on your skin. Learn how to keep your skin hydrated and healthy during the dry season.',
      image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      date: 'Oct 5, 2025',
      author: 'Sarah Kamau',
      category: 'Skin Care',
    },
    {
      title: 'DIY Hair Masks You Can Make at Home',
      excerpt: 'Save money and nourish your hair with these simple, effective DIY hair mask recipes using ingredients from your kitchen.',
      image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
      date: 'Oct 1, 2025',
      author: 'Grace Ochieng',
      category: 'Hair Care',
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#800020] to-[#600018] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Beauty Blog</h1>
          <p className="text-xl text-white/90">
            Tips, tutorials, and insights from our beauty experts
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className="backdrop-blur-lg bg-white/70 p-6 rounded-2xl border border-[#800020]/10 hover:border-[#800020]/30 transition-all hover:shadow-lg text-left"
            >
              <category.icon className="w-8 h-8 text-[#800020] mb-3" />
              <h3 className="text-lg text-gray-900 mb-1">{category.label}</h3>
              <p className="text-sm text-gray-600">{category.count} articles</p>
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="mb-12">
          <div className="backdrop-blur-lg bg-white/70 rounded-3xl overflow-hidden border border-[#800020]/10 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative aspect-square lg:aspect-auto">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 px-4 py-2 backdrop-blur-md bg-[#D4AF37]/90 text-[#800020] rounded-full">
                  Featured
                </div>
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="inline-block px-3 py-1 bg-[#800020]/10 text-[#800020] text-sm rounded-full mb-4 w-fit">
                  {blogPosts[0].category}
                </div>
                <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-gray-600 mb-6 text-lg">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                  <span>{blogPosts[0].date}</span>
                  <span>•</span>
                  <span>{blogPosts[0].author}</span>
                </div>
                <button className="px-8 py-3 bg-gradient-to-r from-[#800020] to-[#600018] text-white rounded-full hover:shadow-lg transition-all w-fit">
                  Read Full Article
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Posts */}
        <div>
          <h2 className="text-3xl text-gray-900 mb-8">Recent Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.slice(1).map((post, index) => (
              <BlogCard key={index} {...post} />
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20 backdrop-blur-xl bg-gradient-to-r from-[#800020] to-[#600018] rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Get the latest beauty tips, product launches, and exclusive offers delivered straight to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-full bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37] backdrop-blur-md"
            />
            <button className="px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#FFD700] text-[#800020] rounded-full hover:shadow-lg transition-all whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
