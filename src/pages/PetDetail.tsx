import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { ChevronLeft, Info, Calendar, Scissors, FolderHeart, Activity, Ruler, Weight } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

export default function PetDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock detail (assuming it's Milo for demo)
  const pet = {
    name: "Milo",
    type: "Kucing",
    breed: "Persian",
    gender: "Jantan",
    age: "2 Tahun",
    weight: "4.5 kg",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=300",
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Detail Hewan" showBack />

      {/* Profile Hero */}
      <section className="flex flex-col items-center mb-10">
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 rounded-full border-4 border-white shadow-2xl overflow-hidden mb-6 relative"
        >
          <img src={pet.image} alt="Pet" className="w-full h-full object-cover" />
          <div className="absolute bottom-1 right-1 bg-brand-active text-white p-1 rounded-full border-2 border-white shadow-sm">
            <Activity size={12} />
          </div>
        </motion.div>
        
        <h2 className="text-3xl font-black mb-2">{pet.name}</h2>
        <span className="bg-brand-primary text-brand-text px-6 py-1 rounded-full text-xs font-bold shadow-sm">
          {pet.type} • {pet.breed}
        </span>
      </section>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        <div className="bg-brand-surface p-4 rounded-3xl border border-brand-primary/10 shadow-sm flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-2.5 rounded-2xl">
            <Calendar size={18} />
          </div>
          <div>
            <p className="text-[10px] text-brand-text-muted font-bold uppercase">Umur</p>
            <p className="text-sm font-black">{pet.age}</p>
          </div>
        </div>
        <div className="bg-brand-surface p-4 rounded-3xl border border-brand-primary/10 shadow-sm flex items-center gap-4">
          <div className="bg-orange-100 text-orange-600 p-2.5 rounded-2xl">
            <Weight size={18} />
          </div>
          <div>
            <p className="text-[10px] text-brand-text-muted font-bold uppercase">Berat</p>
            <p className="text-sm font-black">{pet.weight}</p>
          </div>
        </div>
        <div className="bg-brand-surface p-4 rounded-3xl border border-brand-primary/10 shadow-sm flex items-center gap-4">
          <div className="bg-purple-100 text-purple-600 p-2.5 rounded-2xl">
            <Activity size={18} />
          </div>
          <div>
            <p className="text-[10px] text-brand-text-muted font-bold uppercase">Kelamin</p>
            <p className="text-sm font-black">{pet.gender}</p>
          </div>
        </div>
        <div className="bg-brand-surface p-4 rounded-3xl border border-brand-primary/10 shadow-sm flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-2.5 rounded-2xl">
            <Ruler size={18} />
          </div>
          <div>
            <p className="text-[10px] text-brand-text-muted font-bold uppercase">Ras</p>
            <p className="text-sm font-black truncate max-w-[70px]">{pet.breed}</p>
          </div>
        </div>
      </div>

      {/* Latest Record Card */}
      <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-4 ml-1">Rekam Medis Terakhir</h3>
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-brand-primary/5 flex flex-col gap-4 mb-10">
        <div className="flex justify-between items-start pb-4 border-b border-brand-primary/5">
          <div className="flex items-center gap-3">
             <div className="bg-orange-50 p-2 rounded-xl text-orange-600">
                <Info size={18} />
             </div>
             <div>
                <p className="font-black text-sm">Vaksinasi Terakhir</p>
                <p className="text-[10px] text-brand-text-muted font-bold">Dr. Bagas • 12 Okt 2023</p>
             </div>
          </div>
          <span className="text-[10px] font-black text-brand-active uppercase bg-brand-active/10 px-2 py-0.5 rounded-md">SEHAT</span>
        </div>
        <p className="text-xs text-brand-text-muted leading-relaxed">
          Kondisi fisik sangat prima. Vaksinasi tahunan selesai. Kontrol kembali bulan depan untuk pengecekan gigi.
        </p>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => navigate("/medical")}
          className="flex-1 py-4 bg-brand-surface border border-brand-primary/10 rounded-2xl font-bold flex items-center justify-center gap-2"
        >
          <FolderHeart size={18} /> Rekam Medis
        </button>
        <button 
          onClick={() => navigate("/booking")}
          className="flex-1 py-4 bg-brand-primary text-brand-text rounded-2xl font-extrabold shadow-lg flex items-center justify-center gap-2"
        >
          <Scissors size={18} /> Grooming
        </button>
      </div>

      <BottomNav />
    </motion.div>
  );
}
