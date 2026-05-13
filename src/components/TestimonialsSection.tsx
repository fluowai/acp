import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import Card from "./ui/Card";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "CEO - Tech Solutions",
    text: "A Consultio não chegou apenas para gerar leads. Eles organizaram nosso comercial, nosso CRM e nossa forma de vender.",
    stars: 5
  },
  {
    name: "Juliana Silva",
    role: "Diretora Comercial - Saúde & Bem Estar",
    text: "Depois que estruturamos o processo, ficou muito mais claro onde estavam os gargalos e como escalar de forma sustentável.",
    stars: 5
  },
  {
    name: "Ricardo Oliveira",
    role: "Fundador - Retail Max",
    text: "A diferença foi parar de depender de achismo. Hoje acompanhamos números, funil, atendimento e resultado real todos os dias.",
    stars: 5
  },
  {
    name: "Fernanda Costa",
    role: "Marketing Mgr - Future Logistics",
    text: "Pela primeira vez temos um alinhamento real entre marketing e vendas. A previsibilidade de receita mudou nosso patamar.",
    stars: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Depoimentos reais</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Empresas que decidiram crescer com <span className="text-primary italic">estrutura</span>.
          </h2>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative p-10 h-full border-white/5 bg-surface group overflow-hidden">
               <div className="absolute top-6 right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
                  <Quote size={60} fill="currentColor" />
               </div>
               
               <div className="relative z-10">
                  <div className="flex gap-1 mb-6">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} size={16} className="text-primary" fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-lg md:text-xl text-text leading-relaxed mb-8 italic">
                    "{item.text}"
                  </p>

                  <div className="flex items-center gap-4">
                     <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center font-bold text-primary">
                        {item.name.charAt(0)}
                     </div>
                     <div>
                        <h4 className="font-bold text-white leading-none mb-1">{item.name}</h4>
                        <span className="text-xs text-text-muted">{item.role}</span>
                     </div>
                  </div>
               </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
