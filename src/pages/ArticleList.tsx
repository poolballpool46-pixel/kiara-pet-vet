import { motion } from "motion/react";
import Header from "@/components/Header";
import { ChevronRight, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const articles = [
  { id: 1, title: "Tips Diet Kucing Steril", tag: "Nutrisi", img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200", desc: "Kucing yang sudah disteril cenderung lebih santai dan butuh nutrisi terkontrol..." },
  { id: 2, title: "Vaksin Wajib Anjing", tag: "Medis", img: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=200", desc: "Lindungi anjing kesayangan Anda dari virus mematikan dengan vaksin rutin..." },
  { id: 3, title: "Cara Potong Kuku Kelinci", tag: "Grooming", img: "https://images.unsplash.com/photo-1585110396054-c8112c607ee7?auto=format&fit=crop&q=80&w=200", desc: "Kelinci memiliki pembuluh darah di kuku, pastikan Anda memotong dengan benar..." },
  { id: 4, title: "Menangani Kucing Stres", tag: "Perilaku", img: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&q=80&w=200", desc: "Pindah rumah atau tamu baru bisa membuat kucing stres. Berikut cara mengatasinya..." },
];

export default function ArticleList() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Tips Kesehatan" showBack />

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-muted" size={18} />
        <input 
          type="text" 
          placeholder="Cari tips atau artikel..." 
          className="w-full bg-white border border-brand-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-primary shadow-sm"
        />
      </div>

      <div className="space-y-6">
        {articles.map((article) => (
          <motion.div
            key={article.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(`/articles/${article.id}`)}
            className="bg-white p-4 rounded-[2rem] shadow-sm border border-brand-primary/5 flex gap-4 items-center cursor-pointer"
          >
            <img src={article.img} alt={article.title} className="w-24 h-24 rounded-2xl object-cover shadow-sm shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-[8px] font-black text-brand-active uppercase bg-brand-active/10 px-2 py-0.5 rounded-md inline-block mb-1">
                {article.tag}
              </span>
              <h4 className="font-black text-sm mb-1 leading-snug">{article.title}</h4>
              <p className="text-[10px] text-brand-text-muted line-clamp-2 leading-relaxed">
                {article.desc}
              </p>
            </div>
            <ChevronRight size={16} className="text-brand-text-muted opacity-40 shrink-0" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
