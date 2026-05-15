import { motion } from "motion/react";
import Header from "@/components/Header";
import { useParams } from "react-router-dom";
import { Clock, Share2, Heart, MessageCircle } from "lucide-react";

export default function ArticleDetail() {
  const { id } = useParams();

  // Mock data matching the list
  const article = {
    title: "Tips Diet Kucing Steril",
    tag: "Nutrisi",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600",
    date: "14 Mei 2024",
    readTime: "5 mnt baca",
    author: "Dr. Sarah Wijaya",
    content: "Kucing yang sudah menjalani prosedur steril (kebiri/ovariohisterektomi) akan mengalami perubahan hormonal yang signifikan. Metabolisme mereka cenderung melambat, sementara nafsu makan sering kali meningkat.<br/><br/>Hal ini membuat kucing pasca-steril lebih rentan mengalami obesitas. Obesitas pada kucing bukan hanya masalah estetika, tapi juga faktor risiko penyakit serius seperti diabetes dan gangguan sendi.<br/><br/>Berikut tips menjaga berat badan idealnya:<br/>1. Pilih pakan khusus kucing steril yang rendah kalori namun kaya serat.<br/>2. Timbang porsi makan setiap hari, jangan hanya mengandalkan perasaan.<br/>3. Ajak bermain minimal 15 menit sehari agar kalorinya terbakar.<br/>4. Rutin menimbang berat badannya sekali sebulan."
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto pt-24 pb-12 px-5 min-h-screen"
    >
      <Header title="Detail Tips" showBack />

      <div className="rounded-[2.5rem] overflow-hidden shadow-2xl mb-8 relative border-8 border-white">
        <img src={article.img} alt={article.title} className="w-full h-80 object-cover" />
        <div className="absolute top-4 left-4">
           <span className="bg-brand-active text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full shadow-lg">
             {article.tag}
           </span>
        </div>
      </div>

      <div className="px-2">
        <div className="flex items-center gap-4 mb-6 text-[10px] font-black text-brand-text-muted uppercase tracking-widest opacity-60">
           <div className="flex items-center gap-1">
             <Clock size={12} /> {article.readTime}
           </div>
           <div>•</div>
           <div>{article.date}</div>
        </div>

        <h1 className="text-3xl font-black text-brand-text leading-tight mb-6">
          {article.title}
        </h1>

        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-brand-bg">
           <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center font-black text-brand-primary">
             S
           </div>
           <div>
             <p className="text-xs font-black">{article.author}</p>
             <p className="text-[10px] text-brand-text-muted font-bold">Spesialis Feline</p>
           </div>
           <button className="ml-auto bg-brand-bg p-3 rounded-2xl text-brand-text-muted hover:text-brand-active transition-colors">
              <Share2 size={18} />
           </button>
        </div>

        <div 
          className="text-sm text-brand-text-muted leading-relaxed font-medium mb-10"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="bg-brand-surface p-6 rounded-[2.5rem] flex items-center justify-around shadow-inner border border-brand-primary/5">
           <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-red-500 shadow-sm border border-brand-primary/5">
                <Heart size={20} />
              </div>
              <span className="text-[10px] font-black">2.4k</span>
           </button>
           <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-500 shadow-sm border border-brand-primary/5">
                <MessageCircle size={20} />
              </div>
              <span className="text-[10px] font-black">128</span>
           </button>
           <button className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-brand-active flex items-center justify-center text-white shadow-lg">
                <Share2 size={20} />
              </div>
              <span className="text-[10px] font-black">Bagikan</span>
           </button>
        </div>
      </div>
    </motion.div>
  );
}
