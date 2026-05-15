import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { History, CheckCircle2, XCircle, Clock4, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const historyList = [
  { id: 1, pet: "Mochi", date: "24 Okt 2023", time: "10:00 - 11:30", service: "Full Grooming", status: "Antri", color: "text-orange-500 bg-orange-100", icon: Clock4 },
  { id: 2, pet: "Boba", date: "20 Okt 2023", time: "13:00 - 14:00", service: "Potong Kuku", status: "Selesai", color: "text-green-500 bg-green-100", icon: CheckCircle2 },
  { id: 3, pet: "Mochi", date: "15 Sep 2023", time: "09:00 - 10:30", service: "Vaksin Rabies", status: "Batal", color: "text-red-500 bg-red-100", icon: XCircle },
];

export default function HistoryPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Riwayat & Jadwal" showBack />

      <section className="mb-8">
        <h2 className="text-2xl font-black mb-6">Aktivitas Terbaru</h2>
        
        <div className="space-y-4">
          {historyList.map((item) => (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.98 }}
              className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-brand-primary/5 relative overflow-hidden group hover:shadow-md transition-all"
            >
              <div className={cn("absolute top-0 left-0 w-1.5 h-full", item.color.split(" ")[0].replace("text", "bg"))} />
              
              <div className="flex justify-between items-start mb-4 pl-2">
                <div className="flex items-center gap-3">
                  <div className="bg-brand-bg w-12 h-12 rounded-2xl flex items-center justify-center text-brand-primary shadow-inner">
                    <History size={20} />
                  </div>
                  <div>
                    <h3 className="font-black text-sm">{item.service}</h3>
                    <p className="text-[10px] text-brand-text-muted font-bold italic">{item.pet}</p>
                  </div>
                </div>
                <div className={cn("px-3 py-1 rounded-full text-[10px] font-black flex items-center gap-1", item.color)}>
                  <item.icon size={10} strokeWidth={3} /> {item.status.toUpperCase()}
                </div>
              </div>

              <div className="bg-brand-bg/50 p-4 rounded-2xl flex items-center justify-between pl-3 border border-brand-primary/5">
                <div className="flex items-center gap-4">
                  <div className="text-[10px]">
                    <p className="text-brand-text-muted font-bold uppercase tracking-widest opacity-60">Tanggal</p>
                    <p className="font-bold text-brand-text">{item.date}</p>
                  </div>
                  <div className="h-6 w-px bg-brand-primary/10" />
                  <div className="text-[10px]">
                    <p className="text-brand-text-muted font-bold uppercase tracking-widest opacity-60">Waktu</p>
                    <p className="font-bold text-brand-text">{item.time}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-brand-text-muted opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <BottomNav />
    </motion.div>
  );
}
