import { ShoppingCart, Menu, X, Search, User } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  cartCount: number;
  onNavigate: (section: string) => void;
  currentSection: string;
}

export function Navbar({ cartCount, onNavigate, currentSection }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', value: 'home' },
    { label: 'Shop', value: 'shop' },
    { label: 'About', value: 'about' },
    { label: 'Blog', value: 'blog' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/70 border-b border-[#800020]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#800020] to-[#D4AF37] flex items-center justify-center shadow-lg">
              <span className="text-white">HB</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-[#800020]">House of Beauty</div>
              <div className="text-xs text-gray-600">Africa</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`relative transition-colors ${
                  currentSection === item.value
                    ? 'text-[#800020]'
                    : 'text-gray-700 hover:text-[#800020]'
                }`}
              >
                {item.label}
                {currentSection === item.value && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#800020] to-[#D4AF37]" />
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:block p-2 hover:bg-[#800020]/10 rounded-full transition-colors">
              <Search className="w-5 h-5 text-[#800020]" />
            </button>
            <button className="hidden sm:block p-2 hover:bg-[#800020]/10 rounded-full transition-colors">
              <User className="w-5 h-5 text-[#800020]" />
            </button>
            <button className="relative p-2 hover:bg-[#800020]/10 rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5 text-[#800020]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] text-white text-xs rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2 hover:bg-[#800020]/10 rounded-full transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-[#800020]" />
              ) : (
                <Menu className="w-6 h-6 text-[#800020]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 backdrop-blur-xl bg-white/95 border-b border-[#800020]/10 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                  currentSection === item.value
                    ? 'bg-[#800020] text-white'
                    : 'text-gray-700 hover:bg-[#800020]/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
