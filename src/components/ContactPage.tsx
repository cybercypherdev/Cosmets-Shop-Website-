import { MapPin, Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#800020] to-[#600018] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl mb-4">Contact Us</h1>
          <p className="text-xl text-white/90">
            We'd love to hear from you. Get in touch with us today!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 border border-[#800020]/10 hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-[#800020] to-[#D4AF37] rounded-full flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Visit Our Store</h3>
            <p className="text-gray-600">
              Covo Square Mall, Shop 24<br />
              Off Gitanga Road, Kilimani<br />
              Nairobi, Kenya
            </p>
          </div>

          <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 border border-[#800020]/10 hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-[#800020] to-[#D4AF37] rounded-full flex items-center justify-center mb-6">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Call Us</h3>
            <p className="text-gray-600 mb-2">
              Phone: <a href="tel:+254700000000" className="text-[#800020] hover:text-[#D4AF37]">+254 700 000 000</a>
            </p>
            <p className="text-gray-600">
              WhatsApp: <a href="https://wa.me/254700000000" className="text-[#800020] hover:text-[#D4AF37]">+254 700 000 000</a>
            </p>
          </div>

          <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 border border-[#800020]/10 hover:shadow-xl transition-all">
            <div className="w-16 h-16 bg-gradient-to-br from-[#800020] to-[#D4AF37] rounded-full flex items-center justify-center mb-6">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl text-gray-900 mb-3">Opening Hours</h3>
            <p className="text-gray-600">
              Mon - Sat: 9:00 AM - 7:00 PM<br />
              Sunday: 10:00 AM - 5:00 PM<br />
              Public Holidays: 10:00 AM - 4:00 PM
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="backdrop-blur-lg bg-white/70 rounded-2xl p-8 border border-[#800020]/10 shadow-lg">
            <h2 className="text-3xl text-gray-900 mb-6">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm text-gray-700 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] bg-white/50"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] bg-white/50"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] bg-white/50"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] bg-white/50"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm text-gray-700 mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] bg-white/50"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="product">Product Question</option>
                  <option value="order">Order Status</option>
                  <option value="partnership">Business Partnership</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#800020]/20 focus:border-[#800020] bg-white/50 resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#800020] to-[#600018] text-white rounded-full hover:shadow-xl transform hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Map and Additional Info */}
          <div className="space-y-8">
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

            {/* Quick Contact */}
            <div className="backdrop-blur-lg bg-gradient-to-br from-[#800020] to-[#600018] rounded-2xl p-8 text-white">
              <h3 className="text-2xl mb-4">Quick Contact</h3>
              <p className="text-white/90 mb-6">
                Need immediate assistance? Reach out to us directly:
              </p>
              <div className="space-y-4">
                <a
                  href="mailto:info@hoba.co.ke"
                  className="flex items-center gap-3 p-4 backdrop-blur-md bg-white/10 rounded-lg hover:bg-white/20 transition-all border border-white/20"
                >
                  <Mail className="w-5 h-5" />
                  <span>info@hoba.co.ke</span>
                </a>
                <a
                  href="tel:+254700000000"
                  className="flex items-center gap-3 p-4 backdrop-blur-md bg-white/10 rounded-lg hover:bg-white/20 transition-all border border-white/20"
                >
                  <Phone className="w-5 h-5" />
                  <span>+254 700 000 000</span>
                </a>
                <a
                  href="https://wa.me/254700000000"
                  className="flex items-center gap-3 p-4 backdrop-blur-md bg-white/10 rounded-lg hover:bg-white/20 transition-all border border-white/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                q: 'Do you offer delivery services?',
                a: 'Yes! We offer same-day delivery within Nairobi and next-day delivery to surrounding areas. You can also pick up your order from our store.',
              },
              {
                q: 'Are your products authentic?',
                a: 'Absolutely. We only stock genuine products from authorized distributors and trusted brands. Every item comes with a guarantee of authenticity.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept M-Pesa, Airtel Money, cash, and credit/debit cards. All online payments are secure and encrypted.',
              },
              {
                q: 'Can I return a product?',
                a: 'Yes, we have a 14-day return policy for unopened products in their original packaging. Please contact us for more details.',
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="backdrop-blur-lg bg-white/70 rounded-2xl p-6 border border-[#800020]/10"
              >
                <h3 className="text-lg text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
