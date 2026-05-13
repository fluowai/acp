import { motion } from "motion/react";
import { TrendingUp, CheckCircle } from "lucide-react";
import Card from "./ui/Card";
import Button from "./ui/Button";

const cases = [
  {
    title: "Empresa de serviços B2B",
    stat: "+42%",
    statLabel: "oportunidades qualificadas",
    desc: "CRM reorganizado, funil comercial redesenhado e novos roteiros de vendas implementados.",
    color: "primary"
  },
  {
    title: "Clínica de saúde premium",
    stat: "+67%",
    statLabel: "agendamentos mensais",
    desc: "Campanhas de performance integradas com scripts de atendimento e automações de follow-up.",
    color: "accent"
  },
  {
    title: "Negócio Local em Expansão",
    stat: "+31%",
    statLabel: "em conversão comercial",
    desc: "Reestruturação de oferta, treinamento de atendimento e gestão rigorosa de indicadores.",
    color: "primary"
  }
];

export default function CasesSection() {
  return (
    <section id="cases" className="py-24 bg-bg relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-2xl"
        >
          <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Provas e Resultados</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Resultados que mostram o impacto da <span className="text-primary">operação certa</span>.
          </h2>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {cases.map((item, index) => (
          <Card key={index} className="flex flex-col h-full hover:shadow-[0_10px_40px_rgba(255,196,0,0.1)] border-white/5">
            <div className="mb-6">
               <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-wider">Case {index + 1}</span>
               <h3 className="text-xl font-bold mt-3">{item.title}</h3>
            </div>
            
            <div className="flex-1">
               <div className="flex items-end gap-3 mb-4">
                  <span className="text-5xl font-black text-primary">{item.stat}</span>
                  <span className="text-xs text-text-muted mb-2 max-w-[100px] leading-tight font-medium">{item.statLabel}</span>
               </div>
               
               <p className="text-text-muted text-sm leading-relaxed mb-6">
                  {item.desc}
               </p>

               <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <CheckCircle size={14} className="text-success" /> 
                    <span>Antes: Improviso e perda de leads</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-white/60">
                    <CheckCircle size={14} className="text-primary" /> 
                    <span>Depois: Processo, Dados e Escala</span>
                  </div>
               </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="container mx-auto px-6 text-center">
        <Button variant="outline" className="px-10">
          Quero analisar minha operação
        </Button>
      </div>
    </section>
  );
}
