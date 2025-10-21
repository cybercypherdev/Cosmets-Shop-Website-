import { Heart, Users, Award, Target, MapPin, Clock } from 'lucide-react';

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Customer First',
      description: 'Your satisfaction is our top priority. We go above and beyond to ensure you have the best shopping experience.',
    },
    {
      icon: Award,
      title: 'Quality Assured',
      description: 'We only stock authentic, high-quality products from trusted brands and manufacturers.',
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'We are proud to serve the Nairobi community and support local beauty enthusiasts and businesses.',
    },
    {
      icon: Target,
      title: 'Expert Guidance',
      description: 'Our knowledgeable team is always ready to help you find the perfect products for your needs.',
    },
  ];

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#800020]/95 to-[#800020]/70" />
        </div>
        <div className="relative h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <h1 className="text-5xl md:text-6xl mb-4">About Us</h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Your trusted destination for premium beauty products and home appliances in Nairobi
            </p>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  House of Beauty Africa (HOBA) was founded with a simple mission: to bring premium beauty products and quality home appliances to the heart of Nairobi. Located in the vibrant Kilimani neighborhood at Covo Square Mall, we have become a trusted destination for beauty enthusiasts, salon owners, and home shoppers alike.
                </p>
                <p>
                  Our carefully curated selection features authentic products from internationally recognized brands, ensuring that every item meets our high standards of quality and effectiveness. From professional hair care to luxurious skin care, from everyday cosmetics to essential home appliances, we have everything you need under one roof.
                </p>
                <p>
                  What sets us apart is our commitment to personalized service. Our knowledgeable team takes the time to understand your unique needs and recommend products that will truly make a difference. We believe that everyone deserves to look and feel their best, and we are here to help you achieve that.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1626383137804-ff908d2753a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                  alt="Our Store"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-3xl backdrop-blur-lg flex items-center justify-center shadow-2xl">
                <div className="text-center text-[#800020]">
                  <div className="text-3xl">5+</div>
                  <div className="text-sm">Years</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">What we stand for</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/70 p-8 rounded-2xl border border-[#800020]/10 hover:border-[#800020]/30 transition-all hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#800020] to-[#D4AF37] rounded-full flex items-center justify-center mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Store Info */}
            <div>
              <h2 className="text-4xl text-gray-900 mb-6">Visit Our Store</h2>
              <p className="text-gray-700 mb-8">
                We would love to see you in person! Visit us at our beautiful store in Covo Square Mall, where our friendly team is ready to assist you with all your beauty and home appliance needs.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800020]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#800020]" />
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-1">Location</h3>
                    <p className="text-gray-600">
                      Covo Square Mall, Shop 24<br />
                      Off Gitanga Road, Kilimani<br />
                      Nairobi, Kenya
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#800020]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#800020]" />
                  </div>
                  <div>
                    <h3 className="text-lg text-gray-900 mb-1">Opening Hours</h3>
                    <p className="text-gray-600">
                      Monday - Saturday: 9:00 AM - 7:00 PM<br />
                      Sunday: 10:00 AM - 5:00 PM<br />
                      Public Holidays: 10:00 AM - 4:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="backdrop-blur-lg bg-white/70 rounded-2xl overflow-hidden border border-[#800020]/10 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8176659986827!2d36.7634!3d-1.2864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwMTcnMTEuMCJTIDM2wrA0NSc0OC4yIkU!5e0!3m2!1sen!2ske!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="HOBA Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-[#800020] to-[#600018] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Meet Our Team</h2>
          <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
            Our passionate team of beauty experts and customer service professionals is dedicated to helping you find exactly what you need. Stop by and say hello!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 border border-white/20"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full mx-auto mb-4" />
                <h3 className="text-xl mb-2">Team Member</h3>
                <p className="text-white/80">Beauty Consultant</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
