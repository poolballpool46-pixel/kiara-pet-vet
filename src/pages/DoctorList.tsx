import { motion } from "motion/react";
import Header from "@/components/Header";
import { Search, Star, MessageSquare, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const doctors = [
  { id: 1, name: "Dr. Bagas Pratama", spec: "Dokter Hewan Umum", exp: "8 Thn", rating: 4.9, img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200" },
  { id: 2, name: "Dr. Sarah Wijaya", spec: "Spesialis Kucing (Feline)", exp: "5 Thn", rating: 4.8, img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200" },
  { id: 3, name: "Dr. Andi Setiawan", spec: "Ahli Bedah Hewan", exp: "12 Thn", rating: 5.0, img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200" },
];

export default function DoctorList() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Daftar Dokter" showBack />

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Cari spesialisasi..." 
          className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-sm"
        />
      </div>

      <div className="space-y-4">
        {doctors.map((doc) => (
          <motion.div
            key={doc.id}
            whileTap={{ scale: 0.98 }}
            className="bg-white p-4 rounded-[2rem] shadow-sm border border-brand-primary/5 flex gap-4 items-center"
          >
            <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md shrink-0">
               <img src={doc.img} alt={doc.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1 min-w-0">
               <h3 className="font-black text-sm truncate">{doc.name}</h3>
               <p className="text-[10px] text-brand-active font-bold">{doc.spec}</p>
               
               <div className="flex items-center gap-4 mt-3">
                 <div className="flex items-center gap-1">
                   <Star size={10} className="text-yellow-400" fill="currentColor" />
                   <span className="text-[10px] font-black">{doc.rating}</span>
                 </div>
                 <div className="text-[10px] text-brand-text-muted font-bold flex items-center gap-1">
                   <Calendar size={10} /> Exp: {doc.exp}
                 </div>
               </div>
            </div>

            <button className="bg-brand-bg p-3 rounded-xl text-brand-primary border border-brand-primary/10">
               <MessageSquare size={18} />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 p-6 bg-brand-active/5 border border-brand-active/20 rounded-3xl">
         <h4 className="font-black text-sm mb-2">Butuh Konsultasi Mendesak?</h4>
         <p className="text-xs text-brand-text-muted leading-relaxed mb-4 italic">Layanan panggilan dokter ke rumah tersedia 24 jam untuk area Jabodetabek.</p>
         <button className="text-brand-active font-black text-xs flex items-center gap-1">
           Hubungi Operator <ChevronRight size={14} />
         </button>
      </div>
    </motion.div>
  );
}
