import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { PawPrint, ArrowRight } from "lucide-react";

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto relative overflow-hidden bg-brand-primary">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-5%] left-[-10%] w-48 h-48 bg-white/10 rounded-full blur-2xl" />

      <main className="flex-1 flex flex-col items-center justify-center px-10 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="bg-white p-8 rounded-full shadow-2xl mb-12 relative"
        >
          <PawPrint size={80} className="text-brand-primary" fill="currentColor" />
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -bottom-2 -right-2 bg-brand-active text-white p-3 rounded-full border-4 border-white shadow-lg"
          >
            <PawPrint size={24} />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-white text-4xl font-extrabold mb-4"
        >
          Kiara Vet Care
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white/80 text-lg mb-12 font-medium"
        >
          Perawatan Hewan Lebih Mudah dan Terjadwal
        </motion.p>

        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/login")}
          className="bg-white text-brand-primary px-10 py-4 rounded-2xl font-bold text-lg shadow-xl flex items-center gap-3"
        >
          Mulai Sekarang
          <ArrowRight size={20} />
        </motion.button>
      </main>
    </div>
  );
}
