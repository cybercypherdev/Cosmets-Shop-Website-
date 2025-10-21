import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  onClick: () => void;
}

export function CategoryCard({ icon: Icon, title, description, image, onClick }: CategoryCardProps) {
  return (
    <div
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl cursor-pointer h-80"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[#800020]/90 via-[#800020]/50 to-transparent" />
      </div>

      {/* Glass Card */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="backdrop-blur-xl bg-white/10 p-6 rounded-xl border border-white/20 transform transition-all duration-300 group-hover:bg-white/20 group-hover:translate-y-[-8px]">
          <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Icon className="w-6 h-6 text-[#800020]" />
          </div>
          <h3 className="text-2xl text-white mb-2">{title}</h3>
          <p className="text-white/90">{description}</p>
        </div>
      </div>
    </div>
  );
}
