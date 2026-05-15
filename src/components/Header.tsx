import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

interface HeaderProps {
  title: string;
  showBack?: boolean;
}

export default function Header({ title, showBack = false }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 left-0 right-0 bg-brand-primary text-brand-text px-4 py-4 flex items-center justify-between z-50 md:max-w-md md:mx-auto rounded-b-2xl shadow-md">
      <div className="flex items-center gap-3">
        {showBack && (
          <button 
            onClick={() => navigate(-1)}
            className="p-1 hover:bg-black/5 rounded-full transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <h1 className="font-extrabold text-xl tracking-tight">{title}</h1>
      </div>
      <div className="w-10 h-10 rounded-full border-2 border-white/50 overflow-hidden bg-brand-bg">
        <img 
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" 
          alt="Avatar" 
          className="w-full h-full object-cover"
        />
      </div>
    </header>
  );
}
