import { motion } from "motion/react";
import Header from "@/components/Header";
import { Search, MapPin, Phone, Clock, ChevronRight, Navigation } from "lucide-react";

export default function ClinicList() {
  const clinics = [
    { id: 1, name: "Kiara Vet Pusat", address: "Jl. Grand Kiara No. 12, Jaksel", distance: "1.2 km", open: "08:00 - 21:00", phone: "(021) 555-0123" },
    { id: 2, name: "Kiara Vet Bintaro", address: "Gedung Emerald Lt. 2, Tangerang", distance: "4.5 km", open: "24 Jam", phone: "(021) 555-0124" },
    { id: 3, name: "Kiara Vet Depok", address: "Ruko Margonda Raya No. 42", distance: "8.9 km", open: "09:00 - 20:00", phone: "(021) 555-0125" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Lokasi Klinik" showBack />

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Cari cabang terdekat..." 
          className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-sm"
        />
      </div>

      <div className="space-y-6">
        {clinics.map((clinic) => (
          <motion.div
            key={clinic.id}
            whileTap={{ scale: 0.98 }}
            className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-brand-primary/5 group"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-black text-lg">{clinic.name}</h3>
                <p className="text-xs text-brand-text-muted mt-1 flex items-center gap-1">
                  <MapPin size={12} /> {clinic.address}
                </p>
              </div>
              <span className="bg-brand-bg text-brand-primary px-3 py-1 rounded-full text-[10px] font-black">
                {clinic.distance}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-brand-bg/50 p-3 rounded-2xl">
                <p className="text-[8px] font-black text-brand-text-muted uppercase">Jam Operasional</p>
                <p className="text-[10px] font-bold mt-1 flex items-center gap-1">
                  <Clock size={10} /> {clinic.open}
                </p>
              </div>
              <div className="bg-brand-bg/50 p-3 rounded-2xl">
                <p className="text-[8px] font-black text-brand-text-muted uppercase">No. Telepon</p>
                <p className="text-[10px] font-bold mt-1 flex items-center gap-1">
                  <Phone size={10} /> {clinic.phone}
                </p>
              </div>
            </div>

            <button className="w-full bg-brand-primary text-brand-text py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-md">
              <Navigation size={14} /> Petunjuk Jalan
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
