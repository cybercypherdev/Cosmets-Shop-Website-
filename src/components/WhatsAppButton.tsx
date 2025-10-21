import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const phoneNumber = '254700000000'; // Replace with actual WhatsApp number
  const message = 'Hello! I have a question about your products.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="relative">
        {/* Pulse Animation */}
        <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
        
        {/* Button */}
        <div className="relative w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl transition-all transform hover:scale-110">
          <MessageCircle className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 backdrop-blur-xl bg-white/90 text-gray-900 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-200">
        Chat with us on WhatsApp
      </div>
    </a>
  );
}
