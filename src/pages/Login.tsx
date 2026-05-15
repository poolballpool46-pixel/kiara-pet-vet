import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight, PawPrint } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-brand-bg px-8 pt-20">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex flex-col items-center mb-12"
      >
        <div className="bg-brand-primary p-4 rounded-3xl mb-6 shadow-lg">
          <PawPrint size={40} className="text-brand-text" fill="currentColor" />
        </div>
        <h1 className="text-3xl font-black text-brand-text mb-2">Kiara Vet Care</h1>
        <p className="text-brand-text-muted text-center font-medium">Masuk untuk mengelola kesehatan hewan Anda.</p>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest ml-1 opacity-70">Alamat Email</label>
          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" />
            <input 
              type="email" 
              placeholder="anda@contoh.com" 
              className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center ml-1">
            <label className="text-xs font-black uppercase tracking-widest opacity-70">Kata Sandi</label>
            <button className="text-[10px] font-bold text-brand-text-muted hover:text-brand-primary lowercase tracking-tight">Lupa sandi?</button>
          </div>
          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" />
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>
        </div>

        <button 
          onClick={() => navigate("/home")}
          className="w-full bg-brand-primary text-brand-text py-4 rounded-2xl font-black shadow-xl flex items-center justify-center gap-3 mt-10 hover:shadow-2xl transition-all"
        >
          Masuk <ArrowRight size={20} />
        </button>

        <p className="text-center text-xs font-bold text-brand-text-muted mt-10">
          Baru di Kiara Vet Care? <button onClick={() => navigate("/register")} className="text-brand-primary underline">Daftar sekarang</button>
        </p>
      </motion.div>
    </div>
  );
}
