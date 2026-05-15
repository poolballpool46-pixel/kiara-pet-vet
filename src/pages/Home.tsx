import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { 
  PawPrint, Calendar, Syringe, Scissors, History, 
  ChevronRight, Search, MapPin, Stethoscope, BookOpen 
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Home() {
  const navigate = useNavigate();

  const menuItems = [
    { label: "Data Hewan", icon: PawPrint, color: "bg-blue-100 text-blue-600", path: "/pets" },
    { label: "Reservasi Grooming", icon: Scissors, color: "bg-purple-100 text-purple-600", path: "/booking" },
    { label: "Riwayat Medis", icon: History, color: "bg-green-100 text-green-600", path: "/medical" },
  ];

  const articles = [
    { id: 1, title: "Tips Diet Kucing Steril", tag: "Nutrisi", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200" },
    { id: 2, title: "Vaksin Wajib Anjing", tag: "Medis", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=200" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Kiara Vet Care" />

      {/* Search Bar */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Cari layanan, dokter, atau artikel..." 
          className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-sm"
        />
      </div>

      {/* Greeting */}
      <section className="mb-8">
        <h2 className="text-3xl font-black text-brand-text mb-1 italic">Halo, Rani!</h2>
        <p className="text-brand-text-muted font-medium">Pet Anda sehat, hati pun tenang ✨</p>
      </section>

      {/* Quick Stats Bento */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <motion.div 
          whileHover={{ y: -5 }}
          onClick={() => navigate("/pets")}
          className="bg-brand-surface p-5 rounded-[2.5rem] shadow-sm border border-brand-primary/10 flex flex-col justify-between cursor-pointer"
        >
          <div className="bg-brand-bg w-10 h-10 rounded-2xl flex items-center justify-center text-brand-primary mb-4">
            <PawPrint size={20} />
          </div>
          <div>
            <p className="text-[10px] text-brand-text-muted font-black uppercase tracking-wider">Jumlah Hewan</p>
            <p className="text-2xl font-black">3 Ekor</p>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          onClick={() => navigate("/history")}
          className="bg-brand-surface p-5 rounded-[2.5rem] shadow-sm border border-brand-primary/10 flex flex-col justify-between cursor-pointer"
        >
          <div className="bg-brand-active/10 w-10 h-10 rounded-2xl flex items-center justify-center text-brand-active mb-4">
            <Calendar size={20} />
          </div>
          <div>
            <p className="text-[10px] text-brand-text-muted font-black uppercase tracking-wider">Reservasi Aktif</p>
            <p className="text-2xl font-black">1 Janji</p>
          </div>
        </motion.div>
      </div>

      {/* Reminder Card */}
      <motion.div 
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate("/medical")}
        className="bg-brand-active p-6 rounded-[2.5rem] text-white mb-10 shadow-lg relative overflow-hidden cursor-pointer"
      >
        <div className="relative z-10">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Pemberitahuan Terdekat</p>
          <h3 className="text-xl font-black mb-4 leading-tight">Vaksin Milo besok,<br/>Rabu, 24 Okt!</h3>
          <div className="flex items-center gap-2">
            <div className="bg-white/20 px-4 py-2 rounded-xl text-xs font-bold backdrop-blur-md">
              Lihat Detail
            </div>
            <div className="bg-white text-brand-active p-2 rounded-xl">
              <Syringe size={14} fill="currentColor" />
            </div>
          </div>
        </div>
        <PawPrint className="absolute right-[-30px] bottom-[-30px] opacity-10 rotate-12" size={180} />
      </motion.div>

      {/* Main Menu Grid */}
      <section className="mb-10">
        <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-6 ml-1 flex items-center justify-between">
          Layanan Utama
          <ChevronRight size={14} className="text-brand-primary" />
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {menuItems.map((item, idx) => (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(item.path)}
              className={cn(
                "bg-brand-surface p-5 rounded-[2.2rem] shadow-sm border border-brand-primary/5 flex flex-col items-start text-left gap-4",
                idx === 0 ? "col-span-2 flex-row items-center py-4" : "col-span-1"
              )}
            >
              <div className={cn("p-4 rounded-2xl shrink-0", item.color)}>
                <item.icon size={24} />
              </div>
              <div className="flex items-center justify-between w-full">
                <span className="font-black text-sm leading-tight">{item.label}</span>
                <ChevronRight size={16} className="text-brand-text-muted opacity-40" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Secondary Menu */}
      <section className="mb-10">
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
           <button 
             onClick={() => navigate("/clinics")}
             className="flex flex-col items-center gap-3 shrink-0"
           >
             <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center shadow-sm text-brand-primary border border-brand-primary/5">
                <MapPin size={24} />
             </div>
             <span className="text-[10px] font-black uppercase tracking-tighter">Lokasi</span>
           </button>
        </div>
      </section>

      {/* Articles Section */}
      <section className="mb-10">
        <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-6 ml-1 flex items-center justify-between">
          Tips Kesehatan
          <button 
            onClick={() => navigate("/articles")}
            className="text-brand-primary text-[10px] italic hover:underline"
          >
            Lihat Semua
          </button>
        </h3>
        <div className="space-y-4">
          {articles.map((article) => (
            <motion.div 
              key={article.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/articles/${article.id}`)}
              className="bg-white p-4 rounded-3xl shadow-sm border border-brand-primary/5 flex gap-4 items-center cursor-pointer"
            >
              <img src={article.img} alt={article.title} className="w-16 h-16 rounded-2xl object-cover shadow-sm" />
              <div className="flex-1">
                <span className="text-[8px] font-black text-brand-active uppercase bg-brand-active/10 px-2 py-0.5 rounded-md">
                  {article.tag}
                </span>
                <h4 className="font-black text-sm mt-1">{article.title}</h4>
              </div>
              <ChevronRight size={16} className="text-brand-text-muted opacity-40" />
            </motion.div>
          ))}
        </div>
      </section>

      <BottomNav />
    </motion.div>
  );
}
