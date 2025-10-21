import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-[#800020] to-[#600018] text-white">
      {/* Decorative Top Border */}
      <div className="h-1 bg-gradient-to-r from-[#D4AF37] via-[#FFD700] to-[#D4AF37]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center">
                <span className="text-[#800020]">HB</span>
              </div>
              <div>
                <div>House of Beauty</div>
                <div className="text-xs text-white/80">Africa</div>
              </div>
            </div>
            <p className="text-white/80 mb-4">
              Your trusted destination for premium beauty products and home appliances in Nairobi.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all border border-white/20"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all border border-white/20"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 backdrop-blur-md bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all border border-white/20"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'Shop', 'About Us', 'Blog', 'Contact'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="text-lg mb-6">Categories</h3>
            <ul className="space-y-3">
              {['Beauty Products', 'Hair Care', 'Skin Care', 'Home Appliances', 'Sale Items'].map((category) => (
                <li key={category}>
                  <a href="#" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <div className="text-white/80 text-sm">
                  Covo Square Mall, Shop 24<br />
                  Off Gitanga Road, Kilimani<br />
                  Nairobi, Kenya
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#D4AF37]" />
                <a href="tel:+254700000000" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  +254 700 000 000
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#D4AF37]" />
                <a href="mailto:info@hoba.co.ke" className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  info@hoba.co.ke
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-1" />
                <div className="text-white/80 text-sm">
                  Mon - Sat: 9:00 AM - 7:00 PM<br />
                  Sunday: 10:00 AM - 5:00 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2025 House of Beauty Africa. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/60 hover:text-[#D4AF37] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-[#D4AF37] transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/60 hover:text-[#D4AF37] transition-colors">
              Returns & Refunds
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
