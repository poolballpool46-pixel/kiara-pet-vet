import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { Syringe, History, Stethoscope, ChevronRight, Calendar, Pill } from "lucide-react";
import { cn } from "@/lib/utils";

const medicalRecords = [
  { 
    id: 1, 
    pet: "Milo", 
    date: "12 Okt 2023", 
    title: "Vaksinasi Tahunan", 
    desc: "Feline Panleukopenia, Rhinotracheitis, Calicivirus lengkap.", 
    doctor: "Dr. Bagas",
    type: "vaccine",
    icon: Syringe,
    color: "text-orange-600 bg-orange-100"
  },
  { 
    id: 2, 
    pet: "Milo", 
    date: "15 Ags 2023", 
    title: "Pemeriksaan Rutin", 
    desc: "Kondisi sehat. Pemberian obat anti kutu tetes (Spot-on).", 
    doctor: "Dr. Sarah",
    type: "checkup",
    icon: Stethoscope,
    color: "text-blue-600 bg-blue-100"
  },
  { 
    id: 3, 
    pet: "Boba", 
    date: "10 Jul 2023", 
    title: "Pemberian Vitamin", 
    desc: "Booster imun dan vitamin bulu diberikan via injeksi.", 
    doctor: "Dr. Bagas",
    type: "treatment",
    icon: Pill,
    color: "text-green-600 bg-green-100"
  }
];

export default function MedicalHistory() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Rekam Medis" showBack />

      <section className="mb-8">
        <h2 className="text-2xl font-black mb-1">Riwayat Kesehatan</h2>
        <p className="text-brand-text-muted text-sm italic">Daftar lengkap tindakan medis hewan Anda.</p>
      </section>

      {/* Filter Pets Chips */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-8">
        {["Semua", "Milo", "Boba", "Leo"].map((name, idx) => (
          <button 
            key={idx}
            className={cn(
              "px-6 py-2 rounded-2xl text-xs font-bold transition-all",
              idx === 0 ? "bg-brand-primary text-brand-text shadow-md" : "bg-white border border-brand-primary/10 text-brand-text-muted"
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="relative space-y-8">
        {/* Connection Line */}
        <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-brand-primary/10" />

        {medicalRecords.map((record) => (
          <motion.div
            key={record.id}
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-4 relative"
          >
            <div className={cn("w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center relative z-10 shadow-sm", record.color)}>
              <record.icon size={20} />
            </div>

            <div className="flex-1 bg-white p-5 rounded-[2rem] shadow-sm border border-brand-primary/5">
              <div className="flex justify-between items-start mb-3">
                <div className="text-[10px]">
                  <p className="text-brand-text-muted font-bold uppercase tracking-widest opacity-60">Tanggal</p>
                  <p className="font-bold flex items-center gap-1">
                    <Calendar size={10} /> {record.date}
                  </p>
                </div>
                <div className="text-right text-[10px]">
                  <p className="text-brand-text-muted font-bold uppercase tracking-widest opacity-60">Hewan</p>
                  <p className="font-black text-brand-primary">{record.pet}</p>
                </div>
              </div>

              <h3 className="font-black text-base mb-2">{record.title}</h3>
              <p className="text-xs text-brand-text-muted leading-relaxed mb-4">
                {record.desc}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-brand-bg">
                <span className="text-[10px] font-bold text-brand-text-muted italic">Dokter: {record.doctor}</span>
                <button className="text-brand-active flex items-center gap-1 font-bold text-[10px]">
                  Detail <ChevronRight size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <BottomNav />
    </motion.div>
  );
}
