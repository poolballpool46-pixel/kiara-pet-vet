import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { Bell, CheckCircle2, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const notifications = [
  { id: 1, title: "Vaksinasi Milo", desc: "Besok jam 10 pagi di Kiara Vet Pusat.", time: "2 jam lalu", type: "reminder", unread: true },
  { id: 2, title: "Reservasi Bella Berhasil", desc: "Sesi grooming untuk Bella telah dikonfirmasi.", time: "5 jam lalu", type: "success", unread: true },
  { id: 3, title: "Update Rekam Medis", desc: "Catatan Leo telah diperbarui oleh Dr. Sarah.", time: "Kemarin", type: "info", unread: false },
  { id: 4, title: "Kupon Diskon 20%", desc: "Gunakan kode HAPPYPAW untuk grooming minggu ini.", time: "2 hari lalu", type: "promo", unread: false },
];

export default function Notifications() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Notifikasi" />

      <section className="mb-8">
        <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
          Update Terbaru
          <span className="bg-brand-primary text-brand-text text-[10px] font-black px-2 py-0.5 rounded-full">2 BARU</span>
        </h2>
        
        <div className="space-y-4">
          {notifications.map((item) => (
            <motion.div
              key={item.id}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "p-5 rounded-[2rem] shadow-sm border flex gap-4 transition-all",
                item.unread ? "bg-white border-brand-primary/20" : "bg-brand-surface/50 border-transparent opacity-80"
              )}
            >
              <div className={cn(
                "w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center",
                item.type === "reminder" ? "bg-orange-100 text-orange-600" : 
                item.type === "success" ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
              )}>
                {item.type === "reminder" ? <AlertCircle size={20} /> : 
                 item.type === "success" ? <CheckCircle2 size={20} /> : <Info size={20} />}
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={cn("font-bold text-sm", item.unread && "text-brand-text")}>{item.title}</h3>
                  <span className="text-[10px] text-brand-text-muted font-bold">{item.time}</span>
                </div>
                <p className="text-xs text-brand-text-muted leading-relaxed truncate-2-lines">
                  {item.desc}
                </p>
              </div>

              {item.unread && (
                <div className="w-2 h-2 rounded-full bg-brand-primary mt-2" />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      <BottomNav />
    </motion.div>
  );
}
