import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { Scissors, Cat, Dog, Calendar, Clock, Info, CheckCircle, ChevronRight, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Booking() {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(14);
  const [selectedTime, setSelectedTime] = useState("10:00 - 11:00");
  const [selectedGrooming, setSelectedGrooming] = useState("Basic Grooming");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedPetId, setSelectedPetId] = useState(1);

  const pets = [
    { id: 1, name: "Mochi", type: "Kucing • Persia", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=100" },
    { id: 2, name: "Boba", type: "Anjing • Poodle", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=100" }
  ];

  const groomingTypes = [
    { id: "basic", label: "Basic Grooming", price: "Rp 65.000" },
    { id: "white", label: "Grooming Whitening", price: "Rp 85.000" },
    { id: "jamur", label: "Grooming Jamur & Kutu", price: "Rp 95.000" },
    { id: "medicated", label: "Treatment Kulit", price: "Rp 110.000" },
  ];

  const addonsList = [
    { id: "parasit", label: "Obat Anti Parasit", price: "+ Rp 25k" },
    { id: "kuku", label: "Potong Kuku", price: "+ Rp 15k" },
    { id: "telinga", label: "Bersihkan Telinga", price: "+ Rp 15k" },
  ];

  const toggleAddon = (label: string) => {
    setSelectedAddons(prev => 
      prev.includes(label) ? prev.filter(a => a !== label) : [...prev, label]
    );
  };

  const days = [
    { day: "Sen", date: 12 },
    { day: "Sel", date: 13 },
    { day: "Rab", date: 14 },
    { day: "Kam", date: 15 },
    { day: "Jum", date: 16 },
  ];

  const timeSlots = [
    { range: "08:00 - 09:00", quota: 2 },
    { range: "10:00 - 11:00", quota: 5 },
    { range: "11:00 - 12:00", quota: 0 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Reservasi Grooming" showBack />

      <section className="mb-8">
        <h2 className="text-2xl font-black mb-2">Pesan Jadwal</h2>
        <p className="text-brand-text-muted text-sm italic">Pilih tanggal dan jam kedatangan Anda.</p>
      </section>

      {/* Pet Selection */}
      <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-4 ml-1">0. Pilih Hewan</h3>
      <div className="flex gap-3 mb-10 overflow-x-auto hide-scrollbar pb-2">
        {pets.map(pet => (
          <button
            key={pet.id}
            onClick={() => setSelectedPetId(pet.id)}
            className={cn(
              "flex-1 min-w-[140px] p-4 rounded-3xl border-2 transition-all flex flex-col items-center gap-2 relative overflow-hidden",
              selectedPetId === pet.id ? "border-brand-primary bg-white shadow-md ring-2 ring-brand-primary/10" : "border-brand-primary/5 bg-brand-surface opacity-60"
            )}
          >
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border-2 border-brand-bg shadow-sm">
              <img src={pet.img} alt={pet.name} className="w-full h-full object-cover" />
            </div>
            <div className="text-center">
               <p className="font-black text-xs">{pet.name}</p>
               <p className="text-[8px] text-brand-text-muted uppercase tracking-tighter">{pet.type.split(" • ")[0]}</p>
            </div>
            {selectedPetId === pet.id && (
              <CheckCircle className="absolute top-2 right-2 text-brand-primary" size={12} fill="currentColor" fillOpacity={0.1} />
            )}
          </button>
        ))}
      </div>

      {/* Date Selector */}
      <div className="flex justify-between items-center mb-4 ml-1">
        <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest">1. Pilih Tanggal</h3>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="text-[10px] font-black text-brand-primary flex items-center gap-1 bg-brand-primary/5 px-3 py-1.5 rounded-xl border border-brand-primary/10 hover:bg-brand-primary/10 transition-colors"
        >
          Oktober 2023 <ChevronRight size={10} className="rotate-90" />
        </motion.button>
      </div>
      <div className="flex gap-3 mb-10 overflow-x-auto hide-scrollbar pb-2">
        {days.map((d) => (
          <button
            key={d.date}
            onClick={() => setSelectedDay(d.date)}
            className={cn(
              "flex flex-col items-center justify-center min-w-[68px] h-20 rounded-2xl transition-all duration-300 shadow-sm",
              selectedDay === d.date ? "bg-brand-primary text-white scale-105 shadow-xl" : "bg-white text-brand-text border border-brand-primary/10"
            )}
          >
            <span className="text-[10px] font-bold uppercase opacity-70 mb-1">{d.day}</span>
            <span className="text-xl font-black">{d.date}</span>
          </button>
        ))}
      </div>

      {/* Grooming Type Picker */}
      <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-6 ml-1">2. Paket Grooming</h3>
      <div className="grid grid-cols-2 gap-3 mb-10">
        {groomingTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedGrooming(type.label)}
            className={cn(
              "p-4 rounded-3xl border-2 transition-all text-left relative overflow-hidden",
              selectedGrooming === type.label 
                ? "border-brand-primary bg-white shadow-md ring-4 ring-brand-primary/5" 
                : "border-brand-primary/10 bg-brand-surface/50 opacity-80"
            )}
          >
            <p className="font-black text-xs mb-1">{type.label}</p>
            <p className="text-[10px] text-brand-active font-black">{type.price}</p>
            {selectedGrooming === type.label && (
              <CheckCircle className="absolute top-2 right-2 text-brand-primary" size={12} />
            )}
          </button>
        ))}
      </div>

      {/* Addons Picker */}
      <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-4 ml-1">3. Tambahan (Opsional)</h3>
      <div className="flex gap-3 mb-10 overflow-x-auto hide-scrollbar pb-2">
        {addonsList.map((addon) => (
          <button
            key={addon.id}
            onClick={() => toggleAddon(addon.label)}
            className={cn(
              "p-4 min-w-[140px] rounded-2xl border-2 transition-all text-left flex items-center justify-between",
              selectedAddons.includes(addon.label)
                ? "border-brand-active bg-brand-active/5 shadow-sm"
                : "border-brand-primary/10 bg-white"
            )}
          >
            <div>
              <p className="font-black text-[10px] mb-0.5">{addon.label}</p>
              <p className="text-[9px] text-brand-text-muted font-bold">{addon.price}</p>
            </div>
            {selectedAddons.includes(addon.label) && (
              <Check className="text-brand-active" size={14} strokeWidth={3} />
            )}
          </button>
        ))}
      </div>

      {/* Time Picker */}
      <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest mb-6 ml-1">4. Jam Kedatangan</h3>
      
      <div className="space-y-4 mb-12">
        {timeSlots.map((slot, idx) => {
          const isFull = slot.quota === 0;
          const isSelected = selectedTime === slot.range;
          return (
            <button
              key={idx}
              disabled={isFull}
              onClick={() => setSelectedTime(slot.range)}
              className={cn(
                "w-full p-5 rounded-3xl flex items-center justify-between border-2 transition-all relative overflow-hidden",
                isSelected ? "border-brand-active bg-brand-active/5 shadow-md" : 
                isFull ? "border-brand-primary/5 bg-brand-bg opacity-40 cursor-not-allowed" : 
                "border-brand-primary/10 bg-white"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shadow-inner",
                  isSelected ? "bg-brand-active text-white" : "bg-brand-bg text-brand-text-muted"
                )}>
                  <Clock size={20} />
                </div>
                <div className="text-left">
                  <p className={cn("font-black text-sm", isFull && "line-through")}>{slot.range}</p>
                  <p className="text-[10px] text-brand-text-muted font-bold uppercase tracking-wider">Estimasi Selesai 1 Jam</p>
                </div>
              </div>

              <div className="text-right">
                {isFull ? (
                  <span className="text-[10px] font-black text-red-500 uppercase bg-red-100 px-3 py-1 rounded-full">Penuh</span>
                ) : (
                  <div className="flex flex-col items-end">
                    <span className={cn("text-[10px] font-black uppercase mb-0.5", isSelected ? "text-brand-active" : "text-brand-text-muted")}>
                      Tersedia
                    </span>
                    <p className="text-xs font-black">Sisa <span className="text-brand-active">{slot.quota}</span> Slot</p>
                  </div>
                )}
              </div>
              {isSelected && <CheckCircle className="absolute top-2 right-2 text-brand-active" size={12} />}
            </button>
          );
        })}
      </div>

      {/* Booking Summary */}
      <div className="bg-brand-surface p-6 rounded-[2.5rem] border border-brand-primary/5 shadow-inner mb-10">
         <div className="flex justify-between items-start text-left mb-4 pb-4 border-b border-brand-bg/50">
           <div>
             <p className="text-[10px] font-black text-brand-text-muted uppercase tracking-widest opacity-60">Jadwal & Kedatangan</p>
             <p className="font-black text-base">Rab, {selectedDay} Okt 2023</p>
             <p className="text-xs font-bold text-brand-active">Pukul {selectedTime} WIB</p>
           </div>
           <div className="bg-white p-3 rounded-2xl shadow-sm border border-brand-primary/5">
              <Scissors className="text-brand-primary" size={20} />
           </div>
         </div>
         
         <div className="space-y-4">
           <div>
             <p className="text-[10px] font-black text-brand-text-muted uppercase tracking-widest opacity-60">Hewan & Paket</p>
             <p className="font-black text-sm">{pets.find(p => p.id === selectedPetId)?.name} — {selectedGrooming}</p>
             {selectedAddons.length > 0 && (
               <p className="text-[10px] text-brand-active font-black italic">
                 + {selectedAddons.join(", ")}
               </p>
             )}
           </div>
         </div>
      </div>

      <motion.button 
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/booking/success")}
        className="w-full bg-brand-active text-white py-5 rounded-[2.5rem] font-black shadow-xl flex items-center justify-center gap-3 mb-10"
      >
        Konfirmasi Kehadiran
      </motion.button>

      <BottomNav />
    </motion.div>
  );
}
