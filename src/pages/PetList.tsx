import { motion } from "motion/react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import { Plus, ChevronRight, Cat, Dog } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const pets = [
  { id: 1, name: "Milo", breed: "Persian", type: "Kucing", age: "2 Thn", weight: "4.5kg", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200", icon: Cat, gender: "Jantan" },
  { id: 2, name: "Bella", breed: "Golden", type: "Anjing", age: "3 Thn", weight: "25kg", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=200", icon: Dog, gender: "Betina" },
  { id: 3, name: "Leo", breed: "Domestic", type: "Kucing", age: "1 Thn", weight: "3.2kg", image: "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&q=80&w=200", icon: Cat, gender: "Jantan" },
];

export default function PetList() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-md mx-auto pt-24 pb-32 px-5 min-h-screen"
    >
      <Header title="Data Hewan" showBack />

      <section className="mb-8">
        <h2 className="text-2xl font-black mb-2">Hewan Peliharaan</h2>
        <p className="text-brand-text-muted">Kelola informasi kesehatan hewan Anda.</p>
      </section>

      <div className="space-y-4">
        {pets.map((pet) => (
          <motion.div
            key={pet.id}
            whileHover={{ scale: 1.01 }}
            onClick={() => navigate(`/pets/${pet.id}`)}
            className="bg-brand-surface p-5 rounded-[2rem] shadow-sm border border-brand-primary/5 flex items-center gap-5 cursor-pointer group"
          >
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-brand-bg shadow-inner shrink-0 transition-transform duration-300 group-hover:scale-110">
              <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
            </div>
            
            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <h3 className="text-xl font-black">{pet.name}</h3>
                <span className={cn("text-xs font-bold px-3 py-1 rounded-full", pet.type === "Kucing" ? "bg-blue-100 text-blue-600" : "bg-orange-100 text-orange-600")}>
                  {pet.type}
                </span>
              </div>
              
              <div className="flex gap-4 mb-3">
                <div className="text-[10px]">
                  <p className="text-brand-text-muted font-bold uppercase">Ras</p>
                  <p className="font-bold">{pet.breed}</p>
                </div>
                <div className="text-[10px]">
                  <p className="text-brand-text-muted font-bold uppercase">Umur</p>
                  <p className="font-bold">{pet.age}</p>
                </div>
                <div className="text-[10px]">
                  <p className="text-brand-text-muted font-bold uppercase">Berat</p>
                  <p className="font-bold">{pet.weight}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 text-brand-active text-sm font-bold">
                Lihat Detail <ChevronRight size={14} />
              </div>
            </div>
          </motion.div>
        ))}

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/pets/add")}
          className="w-full p-8 border-2 border-dashed border-brand-primary/20 rounded-[2rem] flex flex-col items-center justify-center gap-3 text-brand-primary group hover:bg-brand-primary/5 transition-colors"
        >
          <div className="bg-brand-primary text-white p-3 rounded-2xl group-hover:scale-110 transition-transform">
            <Plus size={32} />
          </div>
          <span className="font-black text-lg">Tambah Hewan</span>
        </motion.button>
      </div>

      <BottomNav />
    </motion.div>
  );
}
