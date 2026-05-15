import { motion } from "motion/react";
import Header from "@/components/Header";
import { User, Mail, Phone, MapPin, Camera, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EditProfile() {
  const navigate = useNavigate();

  const InputField = ({ icon: Icon, label, defaultValue, type = "text" }: any) => (
    <div className="mb-6">
      <label className="text-[10px] font-black text-brand-text-muted uppercase tracking-widest ml-4 mb-2 block opacity-60">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-primary opacity-40 group-focus-within:opacity-100 transition-opacity">
          <Icon size={18} />
        </div>
        <input 
          type={type}
          defaultValue={defaultValue}
          className="w-full bg-white border border-brand-primary/10 rounded-[1.8rem] py-4 pl-14 pr-6 focus:outline-none focus:ring-4 focus:ring-brand-primary/5 focus:border-brand-primary transition-all font-bold text-sm"
        />
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Edit Profil" showBack />

      {/* Avatar Edit */}
      <section className="flex flex-col items-center mb-10">
        <div className="relative group cursor-pointer">
          <div className="w-32 h-32 rounded-[3rem] border-8 border-white shadow-2xl overflow-hidden relative">
            <img 
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
              alt="User" 
              className="w-full h-full object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
               <Camera size={32} className="text-white" />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-brand-primary text-white p-3 rounded-2xl border-4 border-white shadow-lg overflow-hidden">
             <Camera size={16} />
          </div>
        </div>
        <p className="mt-4 text-[10px] font-black text-brand-text-muted uppercase tracking-widest italic">Ketuk untuk ubah foto</p>
      </section>

      {/* Form Section */}
      <section className="space-y-2 mb-10">
        <InputField icon={User} label="Nama Lengkap" defaultValue="Rani Pratama" />
        <InputField icon={Mail} label="Alamat Email" defaultValue="rani.petparent@email.com" type="email" />
        <InputField icon={Phone} label="No. Telepon" defaultValue="+62 812 3456 7890" />
        <InputField icon={MapPin} label="Alamat Utama" defaultValue="Jl. Paw Print No. 42, Jakarta" />
      </section>

      {/* Bottom Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/profile")}
        className="w-full bg-brand-active text-white py-5 rounded-[2.5rem] font-black shadow-xl shadow-brand-active/20 flex items-center justify-center gap-3"
      >
        <Check size={20} /> Simpan Perubahan
      </motion.button>
    </motion.div>
  );
}
