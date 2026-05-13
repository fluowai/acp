import { motion } from "motion/react";
import { Filter, Users, Megaphone, Repeat } from "lucide-react";
import Card from "./ui/Card";

const funnels = [
  { 
    title: "Funil de Aquisição", 
    icon: Filter, 
    desc: "Atrair novos leads qualificados por meio de campanhas, conteúdo, indicações e canais estratégicos." 
  },
  { 
    title: "Funil de Retenção", 
    icon: Users, 
    desc: "Evitar churn, aumentar satisfação, melhorar relacionamento e manter clientes ativos por mais tempo." 
  },
  { 
    title: "Funil de Conteúdo", 
    icon: Megaphone, 
    desc: "Construir autoridade, educar o mercado e fortalecer a percepção de valor da sua marca." 
  },
  { 
    title: "Funil de Base", 
    icon: Repeat, 
    desc: "Vender novamente para clientes, recuperar oportunidades e gerar expansão por upsell e cross-sell." 
  },
];

export default function FunnelsSection() {
  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Estratégia Multicanal</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Crescimento previsível exige mais de um <span className="text-primary italic">funil</span>.
          </h2>
          <p className="text-text-muted text-lg">
            Empresas maduras não dependem apenas de tráfego pago. Elas possuem múltiplos fluxos de crescimento trabalhando em harmonia.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8 lg:gap-12">
        {funnels.map((funnel, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="relative p-10 h-full border-primary/5 flex flex-col md:flex-row gap-8 items-center md:items-start group">
               <div className="p-5 rounded-3xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-bg transition-all duration-500 shrink-0">
                  <funnel.icon size={40} />
               </div>
               <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{funnel.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-6">
                    {funnel.desc}
                  </p>
                  <div className="inline-flex items-center text-primary text-xs font-bold gap-2 group-hover:gap-4 transition-all">
                     EXPLORAR ESTRATÉGIA <Filter size={14} />
                  </div>
               </div>
               {/* Background visual detail */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(255,196,0,0.05)_0%,transparent_70%)] pointer-events-none" />
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
