import { motion } from "motion/react";
import Header from "@/components/Header";
import { User, Shield, Bell, Globe, Moon, CreditCard, Lock, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Settings() {
  const SettingGroup = ({ title, children }: any) => (
    <div className="mb-8">
      <h3 className="text-[10px] font-black text-brand-text-muted uppercase tracking-[0.2em] mb-4 ml-6">{title}</h3>
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-brand-primary/5 overflow-hidden">
        {children}
      </div>
    </div>
  );

  const SettingItem = ({ icon: Icon, label, value, color = "text-brand-text-muted", isSwitch = false }: any) => (
    <button className="w-full flex items-center justify-between p-5 hover:bg-brand-bg/50 transition-colors border-b border-brand-bg last:border-0">
      <div className="flex items-center gap-4">
        <div className={cn("p-2.5 rounded-xl bg-brand-bg shadow-inner", color)}>
          <Icon size={18} />
        </div>
        <span className="font-bold text-sm">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {value && <span className="text-xs text-brand-text-muted">{value}</span>}
        {isSwitch ? (
          <div className="w-10 h-6 bg-brand-active rounded-full relative p-1">
            <div className="w-4 h-4 bg-white rounded-full ml-auto" />
          </div>
        ) : (
          <ChevronRight size={16} className="text-brand-text-muted opacity-40" />
        )}
      </div>
    </button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Pengaturan" showBack />

      <SettingGroup title="Akun">
        <SettingItem icon={User} label="Keamanan Akun" value="Tinggi" color="text-blue-500" />
        <SettingItem icon={Lock} label="Ubah Kata Sandi" color="text-purple-500" />
        <SettingItem icon={CreditCard} label="Metode Pembayaran" color="text-brand-active" />
      </SettingGroup>

      <SettingGroup title="Aplikasi">
        <SettingItem icon={Bell} label="Notifikasi Push" isSwitch color="text-orange-500" />
        <SettingItem icon={Moon} label="Mode Gelap" value="Mati" color="text-indigo-500" />
        <SettingItem icon={Globe} label="Bahasa" value="Indonesia" color="text-green-500" />
      </SettingGroup>

      <SettingGroup title="Privasi">
        <SettingItem icon={Shield} label="Izin Aplikasi" color="text-red-500" />
      </SettingGroup>

      <p className="text-center text-[10px] text-brand-text-muted font-bold mt-8 opacity-50">KIARA VET CARE v1.0.4</p>
    </motion.div>
  );
}
