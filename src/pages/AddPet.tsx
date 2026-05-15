import { motion } from "motion/react";
import Header from "@/components/Header";
import { Camera, Save, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AddPet() {
  const navigate = useNavigate();

  const InputField = ({ label, placeholder, type = "text" }: any) => (
    <div className="mb-6">
      <label className="block text-xs font-black text-brand-text-muted uppercase tracking-widest mb-3 ml-1">{label}</label>
      <input 
        type={type}
        placeholder={placeholder}
        className="w-full bg-brand-surface border border-brand-primary/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all shadow-sm"
      />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Tambah Hewan" showBack />

      <div className="flex flex-col items-center mb-10">
        <div className="w-32 h-32 rounded-full bg-brand-surface border-4 border-dashed border-brand-primary/30 flex flex-col items-center justify-center gap-2 cursor-pointer group hover:bg-brand-primary/5 transition-colors">
          <Camera className="text-brand-primary group-hover:scale-110 transition-transform" size={40} />
          <span className="text-[10px] font-black text-brand-text-muted uppercase tracking-tighter">Unggah Foto</span>
        </div>
      </div>

      <div className="bg-brand-surface/50 p-6 rounded-[2.5rem] border border-brand-primary-5 shadow-inner mb-24">
        <InputField label="Nama Hewan" placeholder="Misal: Bella" />
        <div className="mb-6">
          <label className="block text-xs font-black text-brand-text-muted uppercase tracking-widest mb-3 ml-1">Jenis Hewan</label>
          <select className="w-full bg-brand-surface border border-brand-primary/10 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all shadow-sm appearance-none cursor-pointer">
            <option>Pilih jenis hewan</option>
            <option>Kucing</option>
            <option>Anjing</option>
            <option>Lainnya</option>
          </select>
        </div>
        <InputField label="Ras" placeholder="Misal: Persian, Golden" />
        <div className="grid grid-cols-2 gap-4">
          <InputField label="Umur" placeholder="Dalam Tahun" />
          <InputField label="Berat (kg)" placeholder="0.0" type="number" />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-5 bg-brand-bg/80 backdrop-blur-md flex gap-4 max-w-md mx-auto">
        <button 
          onClick={() => navigate(-1)}
          className="flex-1 py-4 bg-brand-surface border border-brand-primary/10 rounded-2xl font-bold flex items-center justify-center gap-2"
        >
          <X size={18} /> Batal
        </button>
        <button 
          onClick={() => navigate("/pets")}
          className="flex-[2] py-4 bg-brand-primary text-white rounded-2xl font-extrabold shadow-lg flex items-center justify-center gap-2"
        >
          <Save size={18} /> Simpan Data
        </button>
      </div>
    </motion.div>
  );
}
