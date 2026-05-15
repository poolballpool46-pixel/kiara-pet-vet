import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Calendar, Clock, MapPin, ArrowRight } from "lucide-react";

export default function BookingSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-brand-bg px-8 items-center justify-center text-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 12 }}
        className="bg-brand-active w-24 h-24 rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-brand-active/40"
      >
        <CheckCircle2 size={48} className="text-white" />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-3xl font-black text-brand-text mb-4">Reservasi Berhasil!</h1>
        <p className="text-brand-text-muted font-medium mb-10">
          Jadwal Anda telah tercatat di sistem kami. Sampai jumpa di Kiara Vet Pusat!
        </p>

        <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-brand-primary/5 space-y-4 mb-10 text-left">
          <div className="flex gap-4 items-center">
            <div className="p-2 bg-brand-bg rounded-xl text-brand-active">
              <Calendar size={18} />
            </div>
            <div>
               <p className="text-[10px] font-black text-brand-text-muted uppercase">Tanggal</p>
               <p className="text-sm font-bold">Rabu, 14 Oktober 2023</p>
            </div>
          </div>
          
          <div className="flex gap-4 items-center">
            <div className="p-2 bg-brand-bg rounded-xl text-brand-active">
              <Clock size={18} />
            </div>
            <div>
               <p className="text-[10px] font-black text-brand-text-muted uppercase">Waktu</p>
               <p className="text-sm font-bold">16:00 WIB</p>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <div className="p-2 bg-brand-bg rounded-xl text-brand-active">
              <MapPin size={18} />
            </div>
            <div>
               <p className="text-[10px] font-black text-brand-text-muted uppercase">Lokasi</p>
               <p className="text-sm font-bold">Kiara Vet Pusat (Jakarta)</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => navigate("/history")}
            className="w-full bg-brand-text text-white py-4 rounded-2xl font-black shadow-lg flex items-center justify-center gap-3"
          >
            Lihat Riwayat <ArrowRight size={18} />
          </button>
          
          <button 
            onClick={() => navigate("/home")}
            className="w-full bg-transparent text-brand-text-muted py-4 rounded-2xl font-bold"
          >
            Kembali ke Beranda
          </button>
        </div>
      </motion.div>
    </div>
  );
}
