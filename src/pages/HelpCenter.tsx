import { motion } from "motion/react";
import Header from "@/components/Header";
import { Search, HelpCircle, MessageCircle, Phone, FileText, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function HelpCenter() {
  const categories = [
    { label: "Pemesanan", count: 12 },
    { label: "Pembayaran", count: 8 },
    { label: "Kesehatan Hewan", count: 24 },
    { label: "Akun & Profil", count: 5 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Bantuan" showBack />

      <section className="mb-10 text-center">
        <div className="bg-brand-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <HelpCircle size={40} className="text-brand-primary" />
        </div>
        <h2 className="text-2xl font-black mb-4">Ada yang bisa dibantu?</h2>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" size={18} />
          <input 
            type="text" 
            placeholder="Cari topik bantuan..." 
            className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-sm"
          />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 mb-10">
        {categories.map((cat, idx) => (
          <button key={idx} className="bg-white p-5 rounded-3xl border border-brand-primary/5 shadow-sm text-left hover:border-brand-primary/20 transition-all">
            <p className="font-black text-sm mb-1">{cat.label}</p>
            <p className="text-[10px] text-brand-text-muted font-bold">{cat.count} Artikel</p>
          </button>
        ))}
      </section>

      <section className="space-y-4">
        <h3 className="text-xs font-black text-brand-text-muted uppercase tracking-widest ml-1 mb-4">Butuh Bantuan Langsung?</h3>
        
        <button className="w-full bg-brand-active text-white p-5 rounded-3xl flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-4">
            <MessageCircle size={20} />
            <div className="text-left">
              <p className="font-black text-sm">Chat dengan Kami</p>
              <p className="text-[10px] opacity-80">Aktif 08:00 - 20:00</p>
            </div>
          </div>
          <ChevronRight size={18} />
        </button>

        <button className="w-full bg-white border border-brand-active text-brand-active p-5 rounded-3xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <Phone size={20} />
            <div className="text-left">
              <p className="font-black text-sm">Hubungi Call Center</p>
              <p className="text-[10px] opacity-80">Layanan Darurat 24 Jam</p>
            </div>
          </div>
          <ChevronRight size={18} />
        </button>

        <button className="w-full bg-brand-surface border border-brand-primary/5 text-brand-text p-5 rounded-3xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <FileText size={20} className="text-brand-text-muted" />
            <div className="text-left">
              <p className="font-black text-sm">Syarat & Ketentuan</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-brand-text-muted opacity-40" />
        </button>
      </section>
    </motion.div>
  );
}
