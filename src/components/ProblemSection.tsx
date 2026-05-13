import { motion } from "motion/react";
import { AlertCircle, XCircle } from "lucide-react";
import Card from "./ui/Card";

const problems = [
  { 
    title: "Vazamento de Leads", 
    desc: "Leads chegam, mas ninguém acompanha corretamente no tempo certo." 
  },
  { 
    title: "Equipe Desalinhada", 
    desc: "O time comercial não sabe qualificar ou seguir um roteiro vencedor." 
  },
  { 
    title: "Caos no CRM", 
    desc: "O CRM está bagunçado, desatualizado ou simplesmente nem existe." 
  },
  { 
    title: "Falta de Follow-up", 
    desc: "Não existe processo constante de acompanhamento para fechar vendas." 
  },
  { 
    title: "Silos Internos", 
    desc: "O marketing não conversa com vendas e o feedback é inexistente." 
  },
  { 
    title: "Decisões no Escuro", 
    desc: "O gestor não tem indicadores confiáveis para tomar decisões estratégicas." 
  }
];

export default function ProblemSection() {
  return (
    <section className="py-24 bg-bg relative overflow-hidden">
      <div className="container mx-auto px-6 mb-16 text-center max-w-3xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Obstáculos ao crescimento</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            O problema não é só falta de leads. É <span className="text-primary italic">falta de operação</span>.
          </h2>
          <p className="text-text-muted text-lg">
            Muitas empresas investem em tráfego e campanhas, mas continuam perdendo oportunidades porque não possuem processo comercial, CRM, acompanhamento e uma gestão orientada a dados.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {problems.map((problem, index) => (
          <Card key={index} className="group relative overflow-hidden border-white/5 hover:border-primary/20">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <XCircle size={48} className="text-primary" />
            </div>
            
            <div className="relative z-10">
              <div className="p-2 w-fit rounded-lg bg-primary/5 text-primary mb-4">
                <AlertCircle size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{problem.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {problem.desc}
              </p>
            </div>
            
            {/* Hover visual underline */}
            <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary transition-all duration-500 group-hover:w-full" />
          </Card>
        ))}
      </div>
    </section>
  );
}
