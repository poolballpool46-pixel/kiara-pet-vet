import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, User, Phone, MapPin, ArrowRight, PawPrint } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();

  const InputField = ({ icon: Icon, label, placeholder, type = "text" }: any) => (
    <div className="space-y-2">
      <label className="text-xs font-black uppercase tracking-widest ml-1 opacity-70">{label}</label>
      <div className="relative">
        <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" />
        {type === "textarea" ? (
          <textarea 
            placeholder={placeholder}
            className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary min-h-[100px] resize-none"
          />
        ) : (
          <input 
            type={type} 
            placeholder={placeholder} 
            className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-brand-bg px-8 pt-10 pb-10">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center mb-8"
      >
        <div className="bg-brand-primary p-4 rounded-3xl mb-4 shadow-lg">
          <PawPrint size={32} className="text-brand-text" fill="currentColor" />
        </div>
        <h1 className="text-2xl font-black text-brand-text mb-1">Buat Akun</h1>
        <p className="text-brand-text-muted text-center text-sm font-medium">Bergabunglah untuk pantau kesehatan hewan Anda.</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-5"
      >
        <InputField icon={User} label="Nama Lengkap" placeholder="Jane Doe" />
        <InputField icon={Mail} label="Alamat Email" placeholder="jane@example.com" type="email" />
        <InputField icon={Phone} label="Nomor Telepon" placeholder="+62 812..." type="tel" />
        <InputField icon={MapPin} label="Alamat" placeholder="Jl. Paw Print No. 42..." type="textarea" />
        <InputField icon={Lock} label="Kata Sandi" placeholder="••••••••" type="password" />

        <button 
          onClick={() => navigate("/home")}
          className="w-full bg-brand-primary text-brand-text py-4 rounded-2xl font-black shadow-xl flex items-center justify-center gap-3 mt-6 hover:shadow-2xl transition-all"
        >
          Daftar Sekarang <ArrowRight size={20} />
        </button>

        <p className="text-center text-xs font-bold text-brand-text-muted mt-6">
          Sudah punya akun? <button onClick={() => navigate("/login")} className="text-brand-primary underline">Masuk di sini</button>
        </p>
      </motion.div>
    </div>
  );
}
