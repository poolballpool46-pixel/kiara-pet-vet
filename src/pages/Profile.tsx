import { motion } from "motion/react";
import Header from "@/components/Header";
import { 
  User, Mail, Phone, MapPin, Bell, HelpCircle, 
  LogOut, ChevronRight, ShieldCheck, CreditCard, 
  Settings, Award, Heart, PawPrint, History, Calendar
} from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Profile() {
  const navigate = useNavigate();

  const MenuItem = ({ icon: Icon, label, color = "text-brand-text-muted", onClick }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-5 hover:bg-brand-primary/5 transition-all group"
    >
      <div className="flex items-center gap-4">
        <div className={cn("p-3 rounded-2xl bg-white shadow-sm transition-transform group-hover:scale-110", color)}>
          <Icon size={18} />
        </div>
        <span className="font-black text-sm text-brand-text">{label}</span>
      </div>
      <ChevronRight size={16} className="text-brand-text-muted opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
    </button>
  );

  const stats = [
    { label: "Hewan", value: "3", icon: PawPrint, color: "text-blue-500" },
    { label: "Janji", value: "1", icon: Calendar, color: "text-brand-active" },
    { label: "Riwayat", value: "12", icon: History, color: "text-green-500" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen bg-brand-bg/30"
    >
      <Header title="Profil" />

      {/* Hero Profile Card */}
      <section className="mb-10">
        <div className="bg-brand-surface p-8 rounded-[3rem] shadow-sm border border-brand-primary/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-brand-primary/5 rounded-full -mr-20 -mt-20 blur-2xl" />
          
          <div className="flex flex-col items-center relative z-10">
            <div className="relative mb-6">
              <div className="w-28 h-28 rounded-[2.5rem] p-1 border-2 border-brand-primary/20 shadow-xl overflow-hidden bg-white">
                <img 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
                  alt="User" 
                  className="w-full h-full object-cover rounded-[2.2rem]"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-brand-active text-white p-2 rounded-2xl border-4 border-white shadow-lg">
                <ShieldCheck size={16} />
              </div>
            </div>

            <h2 className="text-2xl font-black mb-1">Rani Pratama</h2>
            <div className="flex items-center gap-2 bg-brand-primary/10 px-4 py-1.5 rounded-full mb-8">
               <Award size={14} className="text-brand-primary" />
               <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Gold Member</span>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full">
               {stats.map((stat, i) => (
                 <div key={i} className="bg-white/50 p-4 rounded-3xl text-center border border-brand-primary/5 shadow-sm">
                   <p className="text-xl font-black text-brand-text mb-0.5">{stat.value}</p>
                   <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-tighter">{stat.label}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Data Section */}
      <h3 className="text-[10px] font-black text-brand-text-muted uppercase tracking-widest mb-4 ml-2">Informasi Akun</h3>
      <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-brand-primary/5 space-y-4 mb-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-bg flex items-center justify-center text-brand-primary">
            <Mail size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[8px] font-black text-brand-text-muted uppercase tracking-widest">Email</p>
            <p className="text-sm font-black truncate">rani.petparent@email.com</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-bg flex items-center justify-center text-brand-primary">
            <Phone size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[8px] font-black text-brand-text-muted uppercase tracking-widest">No. Telepon</p>
            <p className="text-sm font-black">+62 812 3456 7890</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-brand-bg flex items-center justify-center text-brand-primary">
            <MapPin size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[8px] font-black text-brand-text-muted uppercase tracking-widest">Alamat Utama</p>
            <p className="text-sm font-black truncate">Jl. Paw Print No. 42, Jakarta</p>
          </div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="space-y-10 mb-12">
        <section>
          <h3 className="text-[10px] font-black text-brand-text-muted uppercase tracking-widest mb-4 ml-2">Preferensi</h3>
          <div className="bg-brand-surface rounded-[2.5rem] shadow-sm border border-brand-primary/5 overflow-hidden">
            <MenuItem icon={User} label="Edit Data Profil" color="text-blue-500" onClick={() => navigate("/profile/edit")} />
            <MenuItem icon={Bell} label="Notifikasi" color="text-orange-500" onClick={() => navigate("/notifications")} />
            <MenuItem icon={Settings} label="Pengaturan Aplikasi" color="text-gray-500" onClick={() => navigate("/settings")} />
          </div>
        </section>

        <section>
          <h3 className="text-[10px] font-black text-brand-text-muted uppercase tracking-widest mb-4 ml-2">Bantuan & Legal</h3>
          <div className="bg-brand-surface rounded-[2.5rem] shadow-sm border border-brand-primary/5 overflow-hidden">
            <MenuItem icon={HelpCircle} label="Pusat Bantuan" color="text-brand-active" onClick={() => navigate("/help")} />
            <MenuItem icon={Heart} label="Beri Rating Kiara" color="text-pink-500" />
            <MenuItem icon={LogOut} label="Keluar Akun" color="text-red-500" onClick={() => navigate("/")} />
          </div>
        </section>
      </div>

      <p className="text-center text-[10px] font-black text-brand-text-muted uppercase tracking-[0.2em] opacity-30 mb-8">
        Kiara Vet Care v2.4.1
      </p>

      <BottomNav />
    </motion.div>
  );
}
